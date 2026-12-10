import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const WORKER_CONFIG_PATH = ".cloudflare/output/v1/workers/default/worker.config.json";

interface BuiltWorkerConfig {
  name?: string;
  workersDev?: boolean;
  previewUrls?: boolean;
  env?: {
    ENVIRONMENT?: { value?: string };
    ALLOW_RESET?: { value?: string };
    LOCAL_USER_EMAIL?: { value?: string };
    CF_ACCESS_TEAM_DOMAIN?: { value?: string };
    CF_ACCESS_AUD?: { value?: string };
    DB?: { id?: string };
  };
}

const { version } = JSON.parse(readFileSync("package.json", "utf8")) as { version: string };
if (process.env.CLOUDFLARE_ENV || process.env.WOOLY_TEST_STATE) {
  throw new Error("Deploy requires the production environment");
}

function runBun(args: string[]): void {
  const result = spawnSync("bun", args, { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!(process.env.CI && existsSync(WORKER_CONFIG_PATH))) {
  runBun(["run", "build"]);
}

const config = JSON.parse(readFileSync(WORKER_CONFIG_PATH, "utf8")) as BuiltWorkerConfig;
if (
  config.name !== "wooly-web" ||
  config.env?.ENVIRONMENT?.value !== "production" ||
  config.env?.ALLOW_RESET?.value !== "false" ||
  config.env?.LOCAL_USER_EMAIL?.value ||
  config.env?.CF_ACCESS_TEAM_DOMAIN?.value !== "nocoo" ||
  config.env?.CF_ACCESS_AUD?.value !==
    "733fc16e1ebab2704e6d1a878403d805255f7e16f0b492bf3955cf053af354d9" ||
  config.env?.DB?.id !== "363acd01-4b0d-4826-ab43-fc1293a1c986" ||
  config.workersDev !== false ||
  config.previewUrls !== false
) {
  throw new Error(
    "Production Worker, Access and D1 configuration must match the approved deployment",
  );
}

runBun(["x", "cf", "deploy", "--prebuilt", "--tag", `v${version}`]);
