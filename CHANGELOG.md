# Changelog

All notable changes to this project will be documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Version numbers follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.16] - 2027-01-02

### Changed
- Upgrade @nocoo/basalt to ^3.10.5 and polish mobile Safari shell (#807)
- Bump @vitejs/plugin-react from 6.3.1 to 6.4.0 (#795)
- Bump cf from 1.2.0 to 1.4.0 (#794)
- Bump vite from 8.4.4 to 8.4.6 (#793)
- Bump miniflare from 5.20261216.0 to 5.20261217.1 (#792)
- Bump @cloudflare/vite-plugin from 2.2.0 to 2.2.3 (#791)
- Bump ws from 8.23.0 to 8.23.4 (#804)

## [1.0.15] - 2026-12-29

### Fixed

- Harden `/api/live` with explicit missing-`DB` guard, `SELECT 1 AS ok`, shared 2,000 ms deadline, `503` `status: "down"` with `checks.db` and `console.error`, and `system1-live` headers (`charset=utf-8`, `no-store`, `nosniff`, `noindex`).

## [1.0.14] - 2026-12-20

### Changed

- Upgrade `@nocoo/basalt` from `3.6.5` to `3.7.0`.
- Remove the `[data-slot="sheet-close"]` CSS hide workaround from `src/app/globals.css` while keeping `SidebarToggle mode="dismiss"`.
- Adopt `<SidebarProvider storageKey="wooly:sidebar-collapsed">`, `<SidebarSearch registerShortcut shortcut="⌘K">`, and structured `SidebarItem` rows inside `SidebarGroup` (with `count`/`countTone="attention"` for optional badges), removing `PersistedSidebarProvider`, custom `⌘K` listener, and manual `railCollapsed` branch.

## [1.0.13] - 2026-12-19

### Changed

- Migrate tooling and tests from Biome, Husky, Vitest, and TypeScript CLI to Bun 1.5 native `bunfig.toml` (`bun fmt`, `bun lint`, `bun check`, `bun test`) and zero-dependency `.githooks/`
- Bump pinned `nocoo/base-ci` workflows and actions to `v2026.28` (`75d55d94f2e5`) and runtime to Bun `1.5.0`
- Update test setup for `bun:test` with `@testing-library/jest-dom` matchers and cleanup, format `index.html` and `src/styles/fonts.css`, and replace `biome-ignore` directives
- Update `AGENTS.md` to document the Bun 1.5 native toolchain and `.githooks/`

## [1.0.12] - 2026-12-19

### Changed

- Bump pinned `nocoo/base-ci` workflows and actions to `v2026.27` (`a8a318475855`) and Node.js to `26.15.1` (addresses CVE-2026-143945)

## [1.0.11] - 2026-12-19

### Changed

- Simplify login badge card by removing footer and updating status label

## [1.0.10] - 2026-12-18

### Changed

- Adopt basalt login-badge component
- Bump semver to 7.8.6
- Enforce vitest strict test guards
- Bump react-router to 8.5.4 (#772)
- Bump cf to 1.1.0 (#770)
- Bump @types/node to 26.6.12 (#769)
- Bump vite to 8.4.2 (#766)
- Bump @cloudflare/vite-plugin to 2.0.3 (#764)
- Bump miniflare to 5.20261208.1 (#765)
- Bump oxc-parser to 0.162.0 (#762)
- Bump lint-staged to 17.7.0 (#759)
- Bump @fontsource-variable/dm-sans to 5.3.1 (#757)
- Bump jose to 6.3.1 (#756)
- Migrate from wrangler to cf cli 1.0 (#768)
- Standardize agents.md to v3
- Bump @biomejs/biome to 2.6.10 (#753)
- Bump valibot to 1.6.0 (#755)
- Bump tailwind-merge to 3.7.3 (#751)
- Bump @playwright/test to 1.65.2 (#745)
- Bump @cloudflare/workers-types to 5.20261203.1 (#749)
- Bump wrangler to 4.171.0 (#705)
- Bump @cloudflare/vite-plugin to 1.72.1 (#754)
- Bump @vitejs/plugin-react to 6.3.1 (#750)
- Bump vite to 8.4.1 (#752)
- Override ws to 8.23.0 to fix GHSA-37g9-w4hg-h9qr (#747)
- Bump tailwind-merge to 3.7.2 (#746)
- Bump oxc-parser to 0.161.0 (#744)
- Bump jose to 6.2.19 (#743)
- Bump lint-staged to 17.6.3 (#741)
- Bump vite to 8.4.0 (#736)
- Bump recharts to 3.11.3 (#727)
- Bump @types/node to 26.6.11 (#722)
- Bump @cloudflare/workers-types to 5.20261129.1 (#662)
- Upgrade @nocoo/basalt to 3.6.3
- Prune branch-padding test and enforce 90/85 coverage thresholds
- Bump vitest to 5.1.2 (#732)
- Bump @vitest/coverage-v8 to 5.1.2 (#731)
- Bump react-router to 8.5.3 (#726)
- Bump oxc-parser to 0.160.0 (#725)
- Bump lint-staged to 17.6.2 (#724)
- Bump @types/react to 19.3.3 (#723)
- Bump @biomejs/biome to 2.6.9 (#721)
- Bump tailwind-merge to 3.7.1 (#716)
- Bump @cloudflare/vite-plugin to 1.70.2 (#706)
- Enable PR concurrency cancellation and upgrade base-ci to v2026.25
- Migrate to unified pipeline.yml (base-ci v2026.24)
- Upgrade base-ci to v2026.20 (#735)
- Migrate release workflow to base-ci v2026.19 and production env (#734)
- Pin base-ci v2026.18, reuse B1 in L3/L4/P1, enable P1 dry-run (#733)
- Align workflows to base-ci v2026.17 and simplify S1/S2 gates (#729)
- Enable biome formatter and format codebase
- Upgrade @nocoo/basalt to 3.6.0
- Bump jose to 6.2.18 (#714)
- Bump vitest to 5.1.1 (#712)
- Bump react-router to 8.5.2 (#711)
- Bump @vitest/coverage-v8 to 5.1.1 (#710)
- Bump recharts to 3.11.0 (#709)
- Bump oxc-parser to 0.159.0 (#704)
- Bump lint-staged to 17.6.1 (#703)
- Bump @biomejs/biome to 2.6.8 (#702)
- Bump @playwright/test to 1.65.1 (#695)
- Bump base-ci to v2026.16
- Normalize AGENTS.md to system1 v2 standard

### Fixed

- Hide duplicate sheet close button in SidebarDrawer

### Removed

- Remove duplicate build/typecheck in L1/L2 and prune View coverage padding (#730)

## [1.0.9] - 2026-11-20

### Changed

- Upgrade `@nocoo/basalt` to `^3.5.1`, drop `lucide-react`, migrate `BarChart`/`Gauge`/`StatCard` to `@nocoo/basalt/components/chart` & `stat-card`, adopt 2-line Basalt CSS, and align `240px` sidebar geometry.

## [1.0.6] - 2026-10-25

### Changed

- Upgrade `@biomejs/biome` to 2.6.3 and `@cloudflare/workers-types` to 5.20261024.1.

## [1.0.5] - 2026-10-24

### Changed

- Override `undici` to 7.30.1 so the dependency scan no longer reports the
  advisories published against 7.29.1.

## [1.0.4] - 2026-10-24

### Changed

- Upgrade `@nocoo/basalt` to 3.2.1 and adopt its 3.x contracts: the sidebar header template, collapsed rail geometry, typography tokens and card/layout spacing roles replace the local padding, font and geometry overrides.
- Size the account card grid and card content for the standard 32px island inset, and anchor the content so the card keeps bank-card proportions.
- Use `LayerCard.Empty` for empty states and the shared 24px layout role for page sections.
- Upgrade Vite to 8.3.5, React Router to 8.5.0, lucide-react to 1.61.0, jose to 6.2.13 and oxc-parser to 0.155.0.
- Upgrade Wrangler to 4.152.0 with `@cloudflare/workers-types` 5.20261023.1, `@cloudflare/vite-plugin` 1.65.0 and miniflare 5.20261019.2-beta.
- Upgrade Biome to 2.6.2, migrating its configuration schema and resolving the two `noComponentHookFactories` findings.
- Stub `ResizeObserver` in the jsdom setup for Basalt 3 selection indicators.

### Removed

- Drop the Caveat handwriting font, its utility and its dependency.

## [1.0.1] - 2026-09-24

### Changed

- Upgrade React Router to 8.4.0, jsdom to 30.1.1, oxc-parser to 0.151.0 and esbuild to 0.28.2.
- Upgrade Wrangler to 4.138.0, the Cloudflare Vite plugin to 1.59.0 and Workers types to 5.20260924.1; align the deployment workflow with Wrangler.
- Clarify Worker operations and the configured unified L1 verification contract.

## [1.0.0] - 2026-09-20

### Added

- Migrate to workers with access
- Add Hexly project link and header tooltips

### Changed

- Document worker operations and cutover
- Verify deployment before release
- Enforce coverage contract
- Align miniflare and wrangler runtimes
- Update node
- Update workers-types
- Update lucide-react
- Standardize claude handbook
- Update @nocoo/basalt to 2.1.8
- Update wrangler
- Update miniflare
- Update jsdom
- Update biome
- Align vitest 5.0.1
- Upgrade wrangler to 4.131.2 (#549)
- Upgrade oxc-parser to 0.150.0 (#548)
- Upgrade miniflare to 5.20260911.1-alpha (#547)
- Upgrade lucide-react to 1.46.0 (#546)
- Upgrade @cloudflare/workers-types to 5.20260914.1 (#545)
- Upgrade @types/node to 26.5.1
- Upgrade oxc-parser to 0.149.0
- Upgrade postcss to 8.5.28
- Upgrade vitest to 5.0.0
- Upgrade @vitest/coverage-v8 to 5.0.0
- Upgrade react-dom to 19.3.0
- Upgrade react to 19.3.0
- Upgrade @types/react-dom to 19.3.0
- Upgrade @types/react to 19.3.0
- Upgrade valibot to 1.5.0
- Upgrade biome to 2.5.13
- Upgrade lint-staged to 17.5.1
- Upgrade lucide-react to 1.45.0
- Upgrade tailwind-merge to 3.7.0
- Upgrade wrangler to 4.131.1
- Upgrade miniflare to 5.20260911.0-alpha
- Upgrade @cloudflare/workers-types to 5.20260911.1
- Upgrade next to 16.3.5
- Pin verified base-ci release contracts
- Inherit base-ci checks and docker release

### Fixed

- Add header link text
- Replace vulnerable Vite transitives and remove exceptions (#550)

### Removed

- Remove unused useThemeReady hook

## [0.1.0] - 2026-09-11

### Added

- Expose release version in health endpoints
- Migrate dialogs, meters and form fields to basalt controls
- Migrate tracker and settings views to basalt chrome
- Migrate sources list, card matrix and points detail views
- Adopt page-header, section-rule and basalt charts
- Migrate app frame, navigation and login to basalt shell
- Refine wooly logo framing
- Refine logo presentation

### Changed

- Record wooly root sign-off
- Record w18 w19 and 95 gates
- Record w18 w19 review fixes
- Adopt LayerCard for points and skeletons, clean generic tokens, address W15-W17
- Install @nocoo/basalt 2.1.7 and configure providers
- Upgrade @cloudflare/workers-types to 5.20260908.1
- Upgrade baseline-browser-mapping to 2.11.21
- Upgrade worker sharp to 0.35.4
- Refresh bilingual project readmes
- Upgrade @types/node to 26.5.0
- Upgrade @cloudflare/workers-types to 5.20260907.1
- Upgrade @cloudflare/workers-types
- Upgrade @cloudflare/workers-types to 5.20260905.1
- Upgrade playwright test to 1.63.0
- Upgrade @cloudflare/workers-types to 5.20260904.1
- Bump lint-staged to 17.4.1
- Upgrade @testing-library/react to 16.3.3
- Bump miniflare to 5.20260828.0-alpha
- Bump wrangler to 4.127.1
- Bump workers types to 5.20260831.1
- Upgrade next to 16.3.4

### Fixed

- Restore card spacing after Basalt migration
- Honor skeleton tailwind widths
- Restore body basalt foreground
- Address review items for group collapse, link button, mobile layout and theme prehydrate

### Removed

- Drop unused destructive alias
- Remove legacy ui components, address review findings, and finalize migration
- Remove unused Separator UI wrapper

## [0.0.7] - 2026-06-22

### Added

- Migrate from appleboy/ssh-action to in-house ssh-deploy@v2026.5

### Changed

- Bump @cloudflare/workers-types 4.20260620.1 → 4.20260621.1 (worker)
- Bump @types/node 25.9.3 → 26.0.0
- Bump @cloudflare/workers-types 4.20260619.1 → 4.20260620.1 (worker)
- Stub localStorage/sessionStorage so jsdom tests work on Node 24+
- Bump @cloudflare/workers-types 4.20260617.1 → 4.20260619.1 (worker)
- Bump miniflare 4.20260616.0 → 4.20260617.1 (worker)
- Bump wrangler 4.101.0 → 4.103.0 (worker)
- Bump lucide-react 1.20.0 → 1.21.0
- Add release.yml smoke test job (actionlint + SHA-pin assertions)
- Pin base-ci reusable workflow to v2026.5 SHA
- Bump undici to 7.28.0 via overrides
- Bump @cloudflare/workers-types 4.20260615.1 → 4.20260617.1 (#99)
- Bump miniflare 4.20260611.0 → 4.20260616.0 (#93)
- Bump wrangler 4.100.0 → 4.101.0 (#94)
- Bump lucide-react 1.18.0 → 1.20.0 (#92)
- Bump @cloudflare/workers-types to ^4.20260615.1 (#77)
- Bump @playwright/test 1.60.0 → 1.61.0 (#78)
- Bump vitest and @vitest/coverage-v8 to 4.1.9 (#89,#90)
- Bump @radix-ui/* primitives (#79-#88)

### Fixed

- Constant-time x-api-key comparison (#98)
- Fail closed when AUTH_ALLOWED_EMAILS is empty

### Removed

- Upgrade eslint 9.39.4 → 10.5.0, drop eslint-config-next

## [0.0.6] - 2026-06-16

### Added

- Show Visa/Mastercard/Amex/UnionPay/JCB/Discover logo on credit cards

### Fixed

- Bump worker vite/ws via overrides
- Bump vite/babel/js-yaml via overrides for OSV gates

## [0.0.5] - 2026-06-15

### Added

- Add release.ts automation, non-interactive

## [0.0.4] - 2026-06-15

First tagged release. Bundles 80 commits accumulated against `main` since
the original `0.0.3` package.json bump — captured as a single Z+1 snapshot
rather than back-filling individual tags. Future releases will follow the
single-purpose-per-release convention from `开发流程：版本号的维护`.

### Highlights

- **UI design overhaul** — full stage 0–3 of `docs/07-ui-design-audit.md`
  shipped: DashboardSegment section dividers, DashboardSkeleton / Sources
  / Tracker / Settings skeletons, SegmentedControl atom, StatCardWidget
  primary/secondary variants with chart-palette accents, Badge variant
  consolidation (info + muted), simplified 2-state ThemeToggle on chrome,
  Caveat handwriting wordmark, sidebar version chip, `data-visual-state`
  selectors on every page root.
- **30 → 36 chart palette** — 6 new white-card schemes (white/cream/cool-
  white/blush/mint/pearl) with proper inset rim + accent text colors;
  overlay-circle contrast bumped across categories.
- **Cards grid scales to 8 columns** at 1920px+.
- **Visual snapshot scaffold** — `scripts/visual-snapshot.ts` Playwright
  driver, mock-mode probe + state fixture routing, 48-shot baseline
  matrix committed under `docs/visual/baseline/`.
- **Dataset caching across routes** — `DatasetProvider` context lifts the
  single `/api/data` fetch above DashboardLayout's `key={pathname}` reset
  boundary, eliminating the "account not found" / empty-state flicker on
  navigation and member filter swaps.
- **dev.sh remote-worker mode** — points at the prod Cloudflare Worker
  by default, only boots local wrangler when `WOOLY_WORKER_URL` starts
  with `localhost`.

### Added

- `DashboardSegment`, `SegmentedControl`, `DatasetProvider`,
  `SourceDetailSkeleton`, `SourcesSkeleton`, `TrackerSkeleton`,
  `SettingsSkeleton`, `ThemeToggleSimple`, `src/lib/version.ts`,
  `src/components/icons/source-category.ts`, `src/components/icons/github.tsx`
- `StatCardWidget` `variant` + `accentColor` props
- `Badge` `info` + `muted` variants
- Source card color schemes 31–36 (white card series)
- `WOOLY_USE_MOCK` + `WOOLY_VISUAL_BYPASS_AUTH` dev-only env flags
- `?_visual=normal|empty|loading` state fixture on `/api/data`

### Changed

- Dashboard / sources / tracker / settings pages now use
  `DashboardSegment` for section grouping
- Sidebar nav group labels: `text-xs tracking-[0.15em] muted-foreground/70`
- Wordmark: Caveat 700, version chip alongside
- `BenefitStatusBadge` is now a thin wrapper over the shared `Badge`
- `sources` page cards grid: `md=2 / lg=3 / xl=4 / 2xl=6 / min-[1920px]=8`
- `useDataset` reads from `DatasetProvider` context (fetch runs once per
  session)

### Fixed

- Detail page no longer flashes "账户不存在" before data loads
- "Add account / benefit / redeemable / member" buttons no longer reopen
  the dialog populated with previously-edited item data
- Visual snapshot script disables CSS animations + waits for chart
  measurement before capturing
- White-card variants visible in the form color picker (added muted plate
  - inset hairline border)
- Source detail header icon renders the lucide component instead of the
  raw category string ("credit-card")
- `colorIndex` validator uses `COLOR_SCHEME_COUNT` instead of hardcoded
  upper bound 30
- Dashboard `chart-9..30` Tailwind utility classes now resolve (theme
  inline `--color-chart-9..30` were missing)
- Login page badge card centers vertically (`mt-auto` on footer was
  consuming the gap)

### Dependencies

Major version bumps:

- `typescript` 5.9.3 → 6.0.3
- `lucide-react` 0.563.0 → 1.17.0 (brand icons removed — Github icon
  extracted into `src/components/icons/github.tsx`)
- `sonner` 1.7.4 → 2.0.7
- `jsdom` 28.1.0 → 29.1.1
- `tailwind-merge` 2.6.1 → 3.6.0
- `@types/node` 22 → 25

Minor / patch bumps across all radix-ui primitives, next 16.2.8 → 16.2.9,
react 19.2.5 → 19.2.7, postcss 8.5.10 → 8.5.15, tailwindcss 4.2.2 → 4.3.0,
miniflare 4.2026.05.15 → 4.2026.06.11, wrangler 4.92.0 → 4.100.0,
vitest 4.1.4 → 4.1.8, @playwright/test 1.60.0 (new dev dep).

ESLint 9 → 10 was attempted and reverted: `eslint-config-next@16.2.9`
still depends on `eslint-plugin-react@7.x` which is incompatible with
ESLint 10. Tracked separately.

### Docs

- New `docs/07-ui-design-audit.md` — full UI audit comparing wooly to pew,
  with stage 0–3 implementation roadmap and acceptance criteria
- `docs/visual/README.md` + `.gitignore` documenting the snapshot
  workspace
- CLAUDE.md updated with two-mode dev workflow and "Working with Claude
  in this repo" notes (don't auto-spawn dev server, don't enable mock
  mode for ad-hoc dev)
