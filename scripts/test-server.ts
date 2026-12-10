import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import cloudflareConfig, { TEST_D1_ID } from "../cloudflare.config.ts";

interface D1RawResponseItem {
  results?: {
    rows?: unknown[][];
  };
}

const testConfig =
  typeof cloudflareConfig === "function"
    ? await cloudflareConfig({ mode: "test", isPreview: false })
    : cloudflareConfig;
const testWorker = testConfig.worker;
const testEnv = testWorker?.env as
  | {
      ENVIRONMENT?: { value?: string };
      DB?: { id?: string };
    }
  | undefined;

if (
  testEnv?.ENVIRONMENT?.value !== "test" ||
  (testWorker?.domains && testWorker.domains.length > 0) ||
  testEnv?.DB?.id !== TEST_D1_ID
) {
  throw new Error("Browser tests require isolated local bindings");
}

const state = mkdtempSync(join(tmpdir(), "wooly-browser-"));
const marker = crypto.randomUUID();
const env = { ...process.env, CI: "1", WOOLY_TEST_STATE: state };

function runCf(args: string[]): string {
  const result = spawnSync("bun", ["x", "cf", ...args], {
    env,
    encoding: "utf8",
    input: "",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr || result.stdout);
  return result.stdout;
}

try {
  runCf([
    "d1",
    "migrations",
    "apply",
    TEST_D1_ID,
    "--local",
    "--persist-to",
    state,
    "--dir",
    "worker/migrations",
  ]);
  runCf([
    "-q",
    "d1",
    "raw",
    TEST_D1_ID,
    "--local",
    "--persist-to",
    state,
    "--sql",
    `CREATE TABLE _test_marker (id TEXT NOT NULL); INSERT INTO _test_marker VALUES ('${marker}');`,
  ]);
  const result = JSON.parse(
    runCf([
      "-q",
      "d1",
      "raw",
      TEST_D1_ID,
      "--local",
      "--persist-to",
      state,
      "--sql",
      "SELECT id FROM _test_marker",
    ]),
  ) as D1RawResponseItem[];
  if (result[0]?.results?.rows?.[0]?.[0] !== marker) {
    throw new Error("Test database marker mismatch");
  }
  const child = spawn(
    "bun",
    [
      "x",
      "cf",
      "dev",
      "--mode",
      "test",
      "--",
      "--host",
      "127.0.0.1",
      "--port",
      "27014",
      "--strictPort",
    ],
    {
      env,
      stdio: "inherit",
    },
  );
  const stop = () => child.kill("SIGTERM");
  process.on("SIGTERM", stop);
  process.on("SIGINT", stop);
  const code = await new Promise<number>((resolve, reject) => {
    child.on("error", reject);
    child.on("exit", (value) => resolve(value ?? 0));
  });
  process.exitCode = code;
} finally {
  rmSync(state, { recursive: true, force: true });
}
