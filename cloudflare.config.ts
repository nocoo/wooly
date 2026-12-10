import { bindings, defineConfig } from "cf/config";

export const PROD_D1_ID = "363acd01-4b0d-4826-ab43-fc1293a1c986";
export const LOCAL_D1_ID = "00000000-0000-4000-8000-000000000001";
export const TEST_D1_ID = "00000000-0000-4000-8000-000000000002";

const ACCOUNT_ID = "d51a8fde361e4be31db17d8c56737c1f";
const ACCESS_TEAM_DOMAIN = "nocoo";
const ACCESS_AUD = "733fc16e1ebab2704e6d1a878403d805255f7e16f0b492bf3955cf053af354d9";

export default defineConfig((ctx) => {
  switch (ctx.mode) {
    case "local": {
      return {
        accountId: ACCOUNT_ID,
        worker: {
          name: "wooly-local",
          compatibilityDate: "2026-09-18",
          compatibilityFlags: ["nodejs_compat"],
          entrypoint: "worker/src/index.ts",
          workersDev: false,
          previewUrls: false,
          observability: {
            enabled: true,
            headSamplingRate: 1,
          },
          assets: {
            notFoundHandling: "single-page-application",
            runWorkerFirst: true,
          },
          env: {
            ENVIRONMENT: bindings.text("local"),
            CF_ACCESS_TEAM_DOMAIN: bindings.text(ACCESS_TEAM_DOMAIN),
            CF_ACCESS_AUD: bindings.text(ACCESS_AUD),
            LOCAL_USER_EMAIL: bindings.text("developer@example.test"),
            ALLOW_RESET: bindings.text("false"),
            DB: bindings.d1({
              name: "wooly-local",
              id: LOCAL_D1_ID,
            }),
            ASSETS: bindings.assets(),
          },
        },
      };
    }
    case "test": {
      return {
        accountId: ACCOUNT_ID,
        worker: {
          name: "wooly-test",
          compatibilityDate: "2026-09-18",
          compatibilityFlags: ["nodejs_compat"],
          entrypoint: "worker/src/index.ts",
          workersDev: false,
          previewUrls: false,
          observability: {
            enabled: true,
            headSamplingRate: 1,
          },
          assets: {
            notFoundHandling: "single-page-application",
            runWorkerFirst: true,
          },
          env: {
            ENVIRONMENT: bindings.text("test"),
            CF_ACCESS_TEAM_DOMAIN: bindings.text(ACCESS_TEAM_DOMAIN),
            CF_ACCESS_AUD: bindings.text(ACCESS_AUD),
            LOCAL_USER_EMAIL: bindings.text("test@example.test"),
            ALLOW_RESET: bindings.text("true"),
            DB: bindings.d1({
              name: "wooly-test",
              id: TEST_D1_ID,
            }),
            ASSETS: bindings.assets(),
          },
        },
      };
    }
    default: {
      return {
        accountId: ACCOUNT_ID,
        worker: {
          name: "wooly-web",
          compatibilityDate: "2026-09-18",
          compatibilityFlags: ["nodejs_compat"],
          entrypoint: "worker/src/index.ts",
          workersDev: false,
          previewUrls: false,
          observability: {
            enabled: true,
            headSamplingRate: 1,
          },
          assets: {
            notFoundHandling: "single-page-application",
            runWorkerFirst: true,
          },
          domains: ["wooly.hexly.ai"],
          env: {
            ENVIRONMENT: bindings.text("production"),
            CF_ACCESS_TEAM_DOMAIN: bindings.text(ACCESS_TEAM_DOMAIN),
            CF_ACCESS_AUD: bindings.text(ACCESS_AUD),
            LOCAL_USER_EMAIL: bindings.text(""),
            ALLOW_RESET: bindings.text("false"),
            DB: bindings.d1({
              name: "wooly-db",
              id: PROD_D1_ID,
            }),
            ASSETS: bindings.assets(),
          },
        },
      };
    }
  }
});
