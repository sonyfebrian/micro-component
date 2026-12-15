# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A proof of concept for extracting reusable MUI components from the `mks_webapp` app into a private npm package (`@mks-ui/core`), to be used as the design system of `mks_webapp`. The toolchain is kept in sync with `mks_webapp` (Node 24, React 19.3.1, MUI 9.5.0, Next.js 16.4.6, pnpm 9.15.9, Jest 30.5). Update it here whenever the webapp's versions change. Check `private` and `publishConfig` in `mks-ui/package.json` before any publish.

The repo has three parts:

- `mks-ui/`: the library itself (TypeScript, built with tsdown, tested with Vitest). This is where most changes happen. See `mks-ui/README.md` for the public API and the props contract.
- `consumers/`: two Next.js apps that install the **packed tarball** to show the package works in real consumer setups:
  - `pages-js/`: Pages Router, plain JS, React 19.3.1, Next 16 (webpack), Jest (CommonJS, like mks_webapp). `.npmrc` sets `engine-strict=true` with `node >=24 <25` and `pnpm ^9`.
  - `app-ts/`: App Router, TypeScript, React 19.3.1, Next 16, MUI's App Router cache provider. Its theme deliberately differs from MKS (green primary, Verdana) so you can see when a component falls back to the consumer theme.
- `tools/browser-check.mjs`: a Playwright (system Chrome) script that loads a running consumer page and checks hydration, computed styles including `:hover`, console errors and pagination.

## Commands

Library (`cd mks-ui`, Node 24 per `.node-version`, npm). Node 24 may need `nvm use 24` first:

```bash
npm install
npm run verify        # full gate: clean, typecheck, lint, test, build, check:dist, publint, attw, check:pack
npm test              # vitest run
npx vitest run src/components/button/ButtonContained.test.tsx   # single file
npx vitest run -t "name of test"                                # single test by name
npm run typecheck     # also compiles type-tests/contracts.tsx
npm run build && npm run check:dist
npm pack              # produces mks-ui-core-<version>.tgz
```

Consumers (pnpm 9, run through `corepack pnpm`) install the library from `artifacts/mks-ui-core-0.1.0.tgz` through a `file:` dependency. After a library change: run `npm pack` in `mks-ui/`, copy the tarball into `artifacts/`, then reinstall in each consumer (pnpm caches `file:` tarballs, so force a reinstall).

```bash
cd consumers/pages-js && pnpm test            # Jest; resolves the CJS build
cd consumers/pages-js && pnpm dev             # port 3101
cd consumers/app-ts && pnpm typecheck
cd consumers/app-ts && pnpm dev               # port 3201
cd consumers/app-ts && node scripts/autocomplete.mjs   # TS language-service check of editor completions
cd tools && node browser-check.mjs <url> <theme-primary-rgb> <font-substring>
```

## Library architecture and invariants

- **Output:** tsdown builds both ESM and CJS with `unbundle: true`, so each source module becomes its own file in `dist/`. Source imports use explicit `.js` extensions because of `NodeNext` and `verbatimModuleSyntax`. Type-only imports must use `import type`; lint enforces this.
- **`"use client"`:** every component module starts with the directive so App Router Server Components can import the components directly. `scripts/check-use-client.mjs` fails the build if the directive is lost in either format, or if it appears on a module that does not have it in source (for example the `index` barrels or `buttonStyles`). Do not add it to barrels.
- **Externals:** `dist` may import only relative files and the peer dependencies (`react`, `react-dom`, `@mui/material`, `@types/react`). `scripts/check-externals.mjs` also scans for inlined MUI or Emotion code and caps every built file at 40 KB (components are unbundled, so a big file means an inlined dependency). A new runtime import must be a peer dependency.
- **Tarball audit:** `scripts/check-pack.mjs` allows only `package.json`, `README.md`, `CHANGELOG.md` and `dist/**` in the tarball, and fails on secrets, `process.env`, internal hosts (bri.co.id, bitbucket, etc.), auth or cookie code, non-allowlisted URLs, and **MKS business terms** (nasabah, kredit, debitur, …). README and CHANGELOG are scanned too, so keep domain vocabulary and internal URLs out of them.
- **Theme:** `src/theme/` ships `createMksTheme()` and `mksThemeOptions`, a copy of the mks_webapp theme (`src/utils/theme/*`, light mode only: the webapp defines `setDarkMode` but never calls it). Storybook uses it in `.storybook/preview.tsx`. After the webapp theme changes, run `npm run build` in `mks-ui/`, then `node tools/compare-webapp-theme.mjs` (builds the webapp theme from its source and diffs it with the package). It lists the intended differences and fails on anything else. MUI 9 no longer applies `MuiButton` color-variant keys (`textPrimary`, `outlinedPrimary`, ...) or `MuiAlert` `standardInfo`-style keys, so the package leaves them out; they are dead code in the webapp too. The brand font is not in the repo: `npm run storybook:fonts` copies it from the webapp into the git-ignored `.storybook/fonts/`.
- **Storybook docs:** `.storybook/MksDocsPage.tsx` is the Docs template for every component. A story file's default export configures it through `parameters.mks` (`heading`, `imports`, `sections`, `hideProps`, typed in `.storybook/mks-docs.ts`) and `parameters.docs.description.component`. Declare the props to show in `argTypes`; the table does not list the inherited MUI props. Foundations pages are `.mdx` files in `src/stories/foundations/` and read tokens from the package, never copies. Stories that need a click-through scenario use a `play` function with `expect`, `fn` and `userEvent` from `storybook/test`; give the story `args: { onClick: fn() }` so the Actions panel logs it. A disabled element cannot be clicked by `userEvent`, so assert `toBeDisabled()` instead. Storybook 10 prints a deprecation notice about the Story Store for stories with `play`; it comes from Storybook itself. Story titles use `Group/Component[/Variant]` and the order is set by `storySort` in `.storybook/preview.tsx`.
- **MUI 9 and the webapp's dead overrides:** the webapp was written for MUI 5, and on MUI 9.5 some of it silently does nothing: `MuiButton` and `MuiAlert` color-variant style keys, and `fontSize`/`fontWeight`/`color` passed to a `Typography` through `slotProps` (system props are gone). Components here reproduce what the webapp renders today, not what its code meant. Before porting a component, render the original under MUI 9 and compare. Known case: `CardWithHeader` ignores `textColor` and shows an 18px title.
- **Tailwind in the originals:** replace `className` utilities with `sx` or inline style, never with Tailwind classes. Remember what the theme adds on top (`MuiButton` text padding `5px 15px`, `MuiCard` padding 15px and width 100%) and hard-code it only where the component, not the theme, owns it. `className` is passed through; the old `tailwind-merge` override semantics are not kept.
- **Ported so far:** see the README table. Not ported on purpose: dead code in the webapp (`ChipSticker`, `ChipsBlue`, `FilterAccordionRight`, `ButtonTooltip`, `navbar-with-button`), `ButtonHover`, `InvertedTrapezoid`, `OtpInput` (its styles live in `globals.css`), and everything built on `@mui/lab` tabs (`navbar/default`, `navbar/scrollable`, `ChipsDefault`), plus `chart` (chart.js), `footer` and `background`.
- **Datatable:** `BaseDatatable` (`src/components/table/`) replaces the webapp's `DataTable`, `TableFooter` and `DataTableWithPagination`. It takes TanStack v8 `ColumnDef`s with layout options in `meta` (`DatatableColumn`), not the webapp's v7-shaped columns, so `@tanstack/react-table` is a required peer dependency and anything importing `@mks-ui/core` needs it installed. The webapp needs a thin adapter from its old column shape (`Header`, `accessor`, `Cell`, 1-based `filterData.pagination`). Header cells of grouped columns are merged with `rowSpan` in `headerRows()`, because TanStack pads shallow columns with placeholder headers above the real one. Selection, row click, client sorting and client/numbered pagination are new; the webapp has none of them. Not ported: sub-rows, divider rows, watermark.
- **Styling:** components use MUI `sx` only, with no Tailwind or global CSS. Brand colors and shadows are hardcoded in `components/button/buttonStyles.ts` (copied from mks_webapp, internal, not exported) so the look does not depend on the consumer theme. The one exception: with `colorType` omitted, the color falls back to the consumer theme's primary, and the font family always comes from the consumer theme. `composeSx` appends the consumer's `sx` (object, function or array) after the base styles so consumer styles always win.
- **Component contracts:** buttons forward refs to `<button>`, accept all MUI `Button` props except `variant`, and add `colorType`. `TablePaginationActions` uses MUI's standard `onPageChange(event, page)` with a zero-based page. This intentionally differs from the legacy mks_webapp one-argument callback. Aria labels are Indonesian.
- **Type contract tests:** `type-tests/contracts.tsx` is never executed. `tsc --noEmit` checks it, and every `@ts-expect-error` line must still error. Update it when the public types change.
- **Testing styles in jsdom:** jsdom cannot evaluate `:hover`, `:active` or `:disabled`, so tests use `src/test-utils/css.ts` (`effectiveStyles(el, ":hover")`) to resolve Emotion's generated rules. Real browser behavior is checked by `tools/browser-check.mjs`.
- **Compatibility:** the peer range is React ^19.3.1 and MUI ^9.5.0, matching mks_webapp. Keep both consumers passing, since together they cover CommonJS with Jest (Pages Router) and the App Router. MUI 9 removed `inputProps` (use `slotProps.input`) and the system props on `Stack` (use `sx`), and contained buttons paint their background through `var(--variant-containedBg)`, which jsdom cannot resolve. Check real colors with `tools/browser-check.mjs`.
- **Known contract differences from mks_webapp (intentional):** `TablePaginationActions` calls `onPageChange(event, page)` where the webapp calls `onPageChange(page)`. `CheckboxDefault` uses MUI's `onChange(event, checked)` where the webapp calls `onChange(!checked)`. `SwitchDefault` is MUI-controlled where the webapp keeps internal state. `CardDefault` passes props to the `Card` where the webapp passes them to the inner div. Webapp call sites need small adapters when they switch.
