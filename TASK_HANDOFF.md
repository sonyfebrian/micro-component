# Current Task Handoff
## Current State
`@mks-ui/core` is a private TypeScript POC at `mks-ui/`, intended as the design
system for `mks_webapp`. It was aligned with the webapp toolchain on 2026-12-14.
## Completed
- Toolchain aligned with `mks_webapp`: Node 24, React 19.3.1, MUI 9.5.0,
  Emotion 11.14, `@types/react` 19.3.0. Peer range is `react`/`react-dom` ^19.3.1
  and `@mui/material` ^9.5.0.
- Consumers aligned: Next 16.4.6 (webpack), Jest 30.5.2, pnpm 9.15.9,
  `engine-strict` with Node 24. `pages-js` and `app-ts` both run React 19.3.1.
- MUI 9 migrations: `inputProps` -> `slotProps.input`, `Stack` system props -> `sx`,
  Switch role is `switch`, and button theme-fallback tests read `--variant-containedBg`.
- Components aligned with the webapp: accordion (details `px: 3`, white divider,
  Material expand icon, icon wrapper), checkbox (exact check path), switch (thumb
  transition, dark mode), card (`text-sm` body wrapper). Button colors and shadows
  were verified against `Shadows.jsx` and the theme `MuiButton` overrides.
- Components: `ButtonContained`, `ButtonOutlined`, `TablePaginationActions`,
  `CardDefault`, `SwitchDefault`, `AccordionDefault`, `AlertInfo`, `AlertWarning`,
  `CheckboxDefault`.
- Verified on 2026-12-14: `npm run verify` passes (62 tests, build, publint, attw,
  pack audit). `pages-js`: 5 Jest tests pass and `next build` works. `app-ts`:
  typecheck and `next build` pass. `tools/browser-check.mjs`: 31/31 on both consumers.
- Theme (2026-12-14): `createMksTheme()` and `mksThemeOptions` in `mks-ui/src/theme/`
  copy the webapp's light theme. The webapp never calls `setDarkMode`, so there is no dark
  variant and the Storybook light/dark toggle was removed. Storybook preview uses the theme,
  the `BRIDigitalText` font (`npm run storybook:fonts`, git-ignored) and the webapp's
  `* { margin: 0; padding: 0 }` base reset. `tools/compare-webapp-theme.mjs` diffs the
  package theme against the webapp's own theme files (needs `npm run build` first).
- MUI 9 finding: `MuiButton` color-variant overrides (`outlinedPrimary`, ...) and `MuiAlert`
  `standardInfo`-style overrides are no longer applied, so they are dead in the webapp and
  left out of the package. `ButtonOutlined` without `colorType` now uses MUI's own hover,
  which is what the webapp renders on MUI 9.
- `CardDefault` gets padding and width from the theme's `MuiCard` override, so it only looks
  like the webapp under `createMksTheme()`.
## Constraints and Decisions
- Use MUI `sx`; do not add global CSS or Tailwind.
- Keep component modules marked with `"use client"`, but not barrel files.
- Preserve explicit `.js` source import extensions and `import type` usage.
- Contracts that intentionally differ from the webapp are listed in `CLAUDE.md`.
## Unfinished Work
- Nothing in `mks_webapp` uses the package yet. Switching call sites needs adapters
  for the contract differences above.
- Storybook phase 1 is done (Docs template, Foundations pages, per-variant stories). Still open:
  the Icons foundation page (needs a decision on shipping the 63 generic webapp icons in the package,
  given the 60 KB dist cap and the business-term audit), the version dropdown (needs per-version deploys),
  and the remaining webapp atoms and presentational molecules.
- Button Playground story (`Components/Button/Playground`) switches between `ButtonContained` and
  `ButtonOutlined` with a `variant` control. A single `Button` component with a `variant` prop was not
  built: it needs the other webapp button variants first and an API decision.
- Phase 2 (2026-12-14): ported `ButtonDefault` (134 webapp files), `FilterAccordion` (49), `TextLabel` (38),
  `FadeIn` (67), `CardWithHeader` (20), `DetailRow`, `IconButtons`, `CardWithoutHeader`,
  `CardWithHeaderFormChild`, `ButtonTextBorderless`, `ButtonLoading`, `ButtonIcon`, `CardNotification`,
  `CardWithBlueHeader`, `Line`, `LoaderSkeleton`, chosen by how many webapp files use them.
- Webapp findings on MUI 9: `CardWithHeader` ignores `textColor` and the 20px title (system props on
  `Typography` are gone), `ButtonTextBorderless` hides its label on hover, and `ButtonDefault` loses its
  full width when a `className` is passed. The package reproduces the first and third as the webapp renders
  them, and fixes the second (white hover text). Worth fixing in the webapp too.
- The webapp's `node_modules` was missing on 2026-12-14, so `tools/compare-webapp-theme.mjs` could not run
  after Phase 2. Run `pnpm install` in `mks_webapp` and rerun it.
- Table (2026-12-14): `BaseDatatable` and `AccordionDatatable` with the story list the user asked for (Basic,
  Kolom & Custom Cell, Sorting client/server, Sticky Header & Freeze Column, Grouped Header, Selection, Row Click
  & Active Row, four pagination stories, Loading, Empty State, Baris Footer; accordion: Default, Dengan Pagination,
  Dengan Selection, Dengan Sorting, Loading State, Empty State). Uses `@tanstack/react-table` as a peer dependency.
  Open: wrapper in the webapp to map its v7-shaped columns, sub-rows and divider rows, watermark.
- Component Docs pages describe behavior and migration only. Usage guidelines (when to use which
  variant) need input from the design team.
- Not ported (Phase 2 leftovers): `navbar/default` and `navbar/scrollable` (11 webapp files, built on
  `@mui/lab` tabs), `OtpInput` (2 files, needs its `globals.css` styles), `ChipsDefault` (`@mui/lab`),
  `ButtonHover`, and the dead code listed in `CLAUDE.md`.
- Not ported (earlier list): `filter-accordion*`, other card variants, button variants
  (`default`, `hover`, `text-only`, ...), and the `Paper` `backgroundImage: none`
  theme override.
- The browser check does not cover accordion, alert, card, checkbox or switch.
- Changes are uncommitted. `npm audit` reports 13 vulnerabilities in dev dependencies.
## Recommended Next Task
Pick one webapp call site per component, replace it with `@mks-ui/core`, and compare
it in the browser against the original before migrating more.
