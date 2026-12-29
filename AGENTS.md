# Wooly

Chinese household benefits & loyalty-points dashboard (Vite React SPA + Cloudflare Worker/D1).
Docs: [README](README.md) · [Dev](docs/08-development.md) · [Notes](docs/10-maintainer-notes.md) · [Docs](docs/README.md) · [Retrospective](Retrospective.md)

## Commands & Pitfalls

- Dev: `db:migrate` (`cf d1 migrations apply <LOCAL_D1_UUID> --local --dir worker/migrations`) before `bun run dev` (`cf dev --mode local`, `wooly.dev.hexly.ai`, `:7014`); local D1/`developer@example.test` in `cloudflare.config.ts`.
- Gates: `typecheck` runs `cf workers types` (`.cloudflare/types/index.d.ts`) + `bun check --no-script` (root/`worker`/`tests`); `lint`/`format`/`check` use Bun 1.5 native `bunfig.toml` (`bun lint` lacks CSS/HTML rules, Biome static `performance/noDelete`, and `security/noSecrets` — covered by `gitleaks` G1 + `typescript/no-dynamic-delete`); `build` runs `cf build` (`.cloudflare/output`); `deploy:check` runs `cf deploy --prebuilt --dry-run`; `test:unit:coverage` runs `bun test src --environment=jsdom`; `test:worker` runs `bun test worker/test` (Miniflare D1); `test:api`/`test:e2e:bdd` hit built Worker.
- Hooks (`.githooks/`, `git config core.hooksPath .githooks`): zero-dep `pre-commit`/`pre-push` require `gitleaks`/`osv-scanner`.

## Invariants

- Chinese UI via `@nocoo/basalt`, Magenta/L0-L3/36-color palette; keep sheep provenance ([notes](docs/10-maintainer-notes.md)).
- Pure immutable models return errors; ViewModels guard one-time hydration and 500ms-debounce full-dataset sync.
- `/api/data` atomically replaces 6 entity arrays + `defaultSettings` (last-write-wins, no merge); send full payloads.
- Access is sole prod IdP: check JWT sig/iss/aud/exp/claims, mutation `Origin`, and `no-store` on `/api/*`.
- Keep prod reset, local identity, `workers.dev`, preview URLs off; keep `wooly-db`; never deploy test configs or prod fixtures.
- `DashboardLayout` keeps chrome mounted, keys content by `pathname`; register routes in `src/App.tsx`, `PAGE_TITLES`, `NAV_GROUPS`.
- Keep `T extends object` on helpers; filter redemptions by `benefitId` before cycle status; apply configured timezone.
- `main` push deploys prod ([pipeline.yml](.github/workflows/pipeline.yml)); run prod D1 migrations first, then `verify:production`. For `/api/live` and monitoring setup, use `system1-live`.
- Releases (`release`), manual deploys (`deploy=true`), prod D1 migrations, and resets need authorization.

## Quality Exceptions

Follows `system1-quality` ([quality-slots.yml](.github/workflows/quality-slots.yml), `quality / Z1: Gate` on `main`).

- All 12 slots enforced (`L3`/`L4`/`P1` reuse `B1`); real Access login (`L4`) `manual`; full `_test_marker` checks `planned`.
- `L1` (excl. views/`src/data/api.ts`/thin hooks) and `L2` (`worker/src`) run via `base-ci` `bun-test` (`lcov_gate.ts`: aggregate lines >=90%, functions >=90%, unimported=0; Bun LCOV omits `BRF/BRH` branch records).

## Resources & Isolation

- Dev: `:7014`, `.cloudflare/state` (daily local D1; never launch a second server).
- L3/L4: ephemeral (`_test_marker`) / `:27014` (`WOOLY_TEST_STATE`); isolated Miniflare, reuse disabled.
- Prod: `https://wooly.hexly.ai` (`wooly-web`, `wooly-db`); read-only unless deploy/migration authorized.
