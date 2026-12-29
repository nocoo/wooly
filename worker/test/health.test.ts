import { afterEach, describe, it, expect, vi } from "bun:test";
import { version } from "../../package.json";
import { handleLive } from "../src/routes/live.js";
import type { Env } from "../src/types.js";
import { failingDb, fetchWorker, makeEnv, mockAssets, stubDb } from "./env.js";

afterEach(() => {
  vi.restoreAllMocks();
});

function request(
  method: string,
  path: string,
  headers?: Record<string, string>,
  urlBase = "http://127.0.0.1",
): Request {
  return new Request(`${urlBase}${path}`, { method, headers });
}

describe("GET /api/live", () => {
  it("returns version, D1 connectivity, and contract headers without auth", async () => {
    const res = await fetchWorker(request("GET", "/api/live"), makeEnv({ DB: stubDb() }));
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("x-robots-tag")).toBe("noindex");
    expect(await res.json()).toEqual({
      status: "ok",
      version,
      storage: "d1",
      database: { connected: true },
      checks: { db: "ok" },
    });
  });

  it("returns 503 down when D1 is unavailable", async () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await fetchWorker(request("GET", "/api/live"), makeEnv({ DB: failingDb() }));
    expect(res.status).toBe(503);
    expect(res.headers.get("content-type")).toBe("application/json; charset=utf-8");
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("x-robots-tag")).toBe("noindex");
    const text = await res.text();
    expect(text).not.toContain("no db");
    expect(JSON.parse(text)).toEqual({
      status: "down",
      version,
      storage: "d1",
      database: { connected: false },
      checks: { db: "error" },
    });
    expect(errSpy).toHaveBeenCalledWith("live_check_db_failed", "no db");
  });

  it("returns 503 down when DB binding is missing", async () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const env = makeEnv({ DB: undefined as unknown as Env["DB"] });
    const res = await handleLive(env);
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({
      status: "down",
      database: { connected: false },
      checks: { db: "error" },
    });
    expect(errSpy).toHaveBeenCalledWith("live_check_missing_binding", "DB");
  });

  it("returns 503 down when DB probe returns unexpected row or exceeds deadline", async () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const badDb = {
      prepare: () => ({ first: async () => ({ ok: 0 }) }),
    } as unknown as Env["DB"];
    const badRes = await handleLive(makeEnv({ DB: badDb }));
    expect(badRes.status).toBe(503);
    expect(errSpy).toHaveBeenCalledWith("live_check_db_failed", "unexpected_result");

    const hangingDb = {
      prepare: () => ({ first: () => new Promise(() => {}) }),
    } as unknown as Env["DB"];
    const timeoutRes = await handleLive(makeEnv({ DB: hangingDb }), 25);
    expect(timeoutRes.status).toBe(503);
    expect(await timeoutRes.json()).toMatchObject({
      status: "down",
      checks: { db: "error" },
    });
    expect(errSpy).toHaveBeenCalledWith("live_check_db_failed", "live_timeout");
  });
});

describe("GET /api/session", () => {
  it("returns local user email and name", async () => {
    const res = await fetchWorker(request("GET", "/api/session"), makeEnv({ DB: stubDb() }));
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(await res.json()).toEqual({
      user: { email: "test@example.test", name: "test" },
    });
  });
});

describe("GET /api/me", () => {
  it("returns local user with authenticated flag and no-store", async () => {
    const fetchMock = vi.fn();
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ name: null, avatar: null }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    try {
      const res = await fetchWorker(request("GET", "/api/me"), makeEnv({ DB: stubDb() }));
      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toBe("no-store");
      expect(await res.json()).toEqual({
        email: "test@example.test",
        name: "test",
        avatar: null,
        authenticated: true,
      });
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe("API 404 and 405", () => {
  it("returns JSON 404 for unknown API routes including /api/v1", async () => {
    const res = await fetchWorker(request("GET", "/api/v1/dataset"), makeEnv({ DB: stubDb() }));
    expect(res.status).toBe(404);
    const body = (await res.json()) as { error: { code: string; message: string } };
    expect(body.error.code).toBe("NOT_FOUND");
    expect(body.error.message).toContain("/api/v1/dataset");
  });

  it("returns JSON 405 for the wrong method on a known API route", async () => {
    const res = await fetchWorker(request("POST", "/api/live"), makeEnv({ DB: stubDb() }));
    expect(res.status).toBe(405);
    const body = (await res.json()) as { error: { code: string } };
    expect(body.error.code).toBe("METHOD_NOT_ALLOWED");
  });
});

describe("ASSETS", () => {
  it("authenticates before ASSETS.fetch", async () => {
    let fetched = false;
    const res = await fetchWorker(
      request("GET", "/"),
      makeEnv({
        DB: stubDb(),
        ASSETS: mockAssets("<html>app</html>", () => {
          fetched = true;
        }),
      }),
    );
    expect(res.status).toBe(200);
    expect(fetched).toBe(true);
    expect(await res.text()).toBe("<html>app</html>");
  });

  it("does not fetch assets without identity", async () => {
    let fetched = false;
    const res = await fetchWorker(
      request("GET", "/", undefined, "https://wooly.hexly.ai"),
      makeEnv({
        DB: stubDb(),
        ENVIRONMENT: "production",
        ASSETS: mockAssets("spa", () => {
          fetched = true;
        }),
      }),
    );
    expect(res.status).toBe(401);
    expect(fetched).toBe(false);
  });
});
