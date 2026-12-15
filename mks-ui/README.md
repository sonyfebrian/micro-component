# @mks-ui/core

Reusable Material UI components for React applications.

## Components

| Component | Purpose |
|---|---|
| `ButtonContained` | Filled MUI `Button` with MKS brand colors |
| `ButtonOutlined` | Outlined MUI `Button` with MKS brand colors |
| `TablePaginationActions` | Previous/next actions for MUI `TablePagination` |
| `CardDefault` | MUI Card with MKS radius and elevation |
| `SwitchDefault` | Compact MUI Switch with MKS styling |
| `AccordionDefault` | MUI Accordion with MKS summary styling |
| `AlertInfo` / `AlertWarning` | MUI alerts with MKS information and warning treatments |
| `CheckboxDefault` | MUI Checkbox with MKS rounded icons |
| `ButtonDefault` | Full-width `fill`, `outline` or `text` button in any color, with an optional popover |
| `ButtonTextBorderless` | Borderless text button with MKS brand colors |
| `ButtonLoading` | Full-width contained button with a loading state |
| `ButtonIcon` / `IconButtons` | Small fixed-size icon button / full-width MUI `IconButton` |
| `CardWithHeader`, `CardWithoutHeader`, `CardWithHeaderFormChild`, `CardWithBlueHeader`, `CardNotification` | Card variants of the main app |
| `FilterAccordion` | Collapsible panel with a blue header bar |
| `BaseDatatable` / `AccordionDatatable` | Data table with sorting, selection, sticky header and columns, grouped headers, row click and pagination / the same inside a `FilterAccordion` |
| `TextLabel` / `DetailRow` | Bold field label / "label : value" row |
| `FadeIn`, `Line`, `LoaderSkeleton` | Fade-in wrapper, horizontal rule, shimmering placeholder |

## Install

Peer dependencies: `react` and `react-dom` 19.3.1+, `@mui/material` 9.5+, `@tanstack/react-table` 8.21+
(used by the data table), and the Emotion packages that MUI requires.

```bash
pnpm add @mks-ui/core @mui/material @emotion/react @emotion/styled @tanstack/react-table
```

## Usage

```jsx
import { ButtonContained, ButtonOutlined, TablePaginationActions } from "@mks-ui/core";
import { TablePagination } from "@mui/material";

<ButtonContained colorType="primary" onClick={save}>Simpan</ButtonContained>
<ButtonOutlined colorType="danger" startIcon={<DeleteIcon />}>Hapus</ButtonOutlined>

<TablePagination
  component="div"
  count={total}
  page={pageIndex}
  rowsPerPage={limit}
  onPageChange={(event, nextPageIndex) => setPageIndex(nextPageIndex)}
  ActionsComponent={TablePaginationActions}
/>

<CardDefault sx={{ p: 2 }}>Ringkasan</CardDefault>
<SwitchDefault defaultChecked label="Aktif" />
<AccordionDefault title="Informasi">Konten</AccordionDefault>
<AlertInfo title="Informasi">Perubahan tersimpan.</AlertInfo>
<CheckboxDefault defaultChecked slotProps={{ input: { "aria-label": "Pilih" } }} />
```

### Button props

Both buttons accept every MUI `Button` prop except `variant`, plus:

| Prop | `ButtonContained` | `ButtonOutlined` |
|---|---|---|
| `colorType` | `"primary" \| "secondary"` | `"primary" \| "secondary" \| "default" \| "danger"` |

When `colorType` is omitted, `ButtonContained` falls back to the MUI theme's primary
color and `ButtonOutlined` uses MUI's own outlined colors. `sx` accepts objects, functions and arrays, and always overrides the
package's base styles. Refs are forwarded to the `<button>` element.

### Pagination callback

`TablePaginationActions` follows MUI's standard contract:
`onPageChange(event, page)`, where `page` is zero-based. Aria labels are fixed
in Indonesian ("Halaman Sebelumnya" / "Halaman Berikutnya").

Earlier integrations that use a one-argument `onPageChange(page)` callback
need an adapter when adopting this package.

### Card, switch and accordion props

`CardDefault` accepts all MUI `Card` props. `SwitchDefault` accepts all MUI
`Switch` props, plus `label`; the legacy `status` and `isDisabled` aliases are
also supported. `AccordionDefault` accepts MUI `Accordion` props plus `title`,
optional `icon`, `expandIcon`, `summarySx`, and `detailsSx`.

`AlertInfo` and `AlertWarning` accept MUI `Alert` props except `severity`; both
add an optional `title` and a `color` prop for the background. `CheckboxDefault`
accepts all MUI `Checkbox` props and uses the package's rounded icons unless
the consumer provides `icon` or `checkedIcon`.

## Styling

- No Tailwind or global CSS is required. Styles are applied with MUI `sx`.
- Brand colors, radius, weight, disabled styles, hover and active colors, and
  button shadows are built in, so the look does not depend on a specific app
  theme.
- The font family still comes from the consumer's MUI theme.

## Next.js

- **Pages Router:** works without extra configuration.
- **App Router:** the component modules are marked `"use client"`, so they can
  be imported directly from Server Components. Use MUI's App Router cache
  provider in the consumer for server-rendered styles.

## Storybook
Browse the components with the MKS theme. The sidebar has three groups:

- **Introduction**: a welcome page.
- **Foundations**: Colors, Typography, Shadow, Radius and Spacing, all read from the package tokens.
- **Components**: a Button playground (switch variant, color, size and state with Controls), plus one page per component with a description, live preview with code, the import line,
  notes on behavior and on migrating from `mks_webapp`, a props table, and one story per variant.

```bash
npm run storybook:fonts   # once: copies the brand font from ../../mks_webapp (git-ignored)
npm run storybook
```
Without the font, the preview falls back to `sans-serif`. Create a static Storybook
site with `npm run build-storybook`.

## Theme
`createMksTheme()` returns the MUI theme of the main app: palette, `BRIDigitalText`
typography, 7px radius, shadows and component overrides. Pass extra `createTheme`
options as arguments. `mksThemeOptions` holds the same values without component
overrides, for apps that build their own theme. `mksBrandColors` holds the 23 Tailwind brand colors of the
main app under their Tailwind names.
```tsx
import { ThemeProvider, CssBaseline } from "@mui/material";
import { createMksTheme } from "@mks-ui/core";

<ThemeProvider theme={createMksTheme()}>
  <CssBaseline />
  {children}
</ThemeProvider>;
```
With the Next.js App Router, call `createMksTheme()` inside a `"use client"` module such as
your providers file, because a theme object cannot be passed from a Server Component.
The font itself is not part of the package; load `BRIDigitalText` in the app.
`CardDefault` gets its padding and width from the theme's `MuiCard` override, so use
this theme to get the same look as the main app.

## Development

Requires Node 24 (see `.node-version`), the same major version as the main app.

```bash
npm install
npm run verify   # clean, typecheck, lint, test, build, dist checks, publint, attw, pack audit
npm pack         # creates the tarball for local consumer testing
```
