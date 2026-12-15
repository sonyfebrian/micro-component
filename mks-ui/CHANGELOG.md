# Changelog
## Unreleased
- Add `BaseDatatable` and `AccordionDatatable`, the data table of the main app on TanStack Table v8: client and
  server sorting, row selection, sticky header and frozen columns, grouped headers, row click and active row,
  client and server pagination (arrows, numbered, and without a total), loading and empty states, footer rows.
  `@tanstack/react-table` 8.21+ is now a peer dependency.
- Add `DatatableFooter`, the pagination bar under a table, and export the `DatatableColumn`, `DatatablePagination`,
  `SortingState` and `RowSelectionState` types.
- Add the components of the main app that its pages use most: `ButtonDefault`, `ButtonTextBorderless`,
  `ButtonLoading`, `ButtonIcon`, `IconButtons`, `CardWithHeader`, `CardWithoutHeader`,
  `CardWithHeaderFormChild`, `CardWithBlueHeader`, `CardNotification`, `FilterAccordion`, `TextLabel`,
  `DetailRow`, `FadeIn`, `Line` and `LoaderSkeleton`, each with tests, a story and a Docs page.
- `ButtonTextBorderless` turns the text white on hover. The main app leaves it unchanged, which hides the
  label of primary and secondary buttons.
- `ButtonLoading` uses MUI 9's `loading` prop instead of `@mui/lab`'s `LoadingButton`.
- Add `createMksTheme()` and `mksThemeOptions`, a copy of the main app's light MUI theme
  (palette, `BRIDigitalText` typography, 7px radius, shadows, component overrides).
- `ButtonOutlined` without `colorType` no longer sets hover colors, matching the main app on MUI 9.
- Add `mksBrandColors`, the 23 Tailwind brand colors of the main app.
- Storybook previews components with the MKS theme. The light/dark toggle is removed.
- Storybook: Button Playground story with a `variant` control, `fn()` actions, and `play` functions
  (Interactions panel) for the button, checkbox, switch, accordion and pagination stories.
- Storybook gets Docs pages (`@storybook/addon-docs`) with a shared template, Foundations pages
  (Colors, Typography, Shadow, Radius, Spacing) and one story per variant for every component.
- Align with the main app toolchain: Node 24, React 19.3.1, MUI 9.5 and Next.js 16.
  Peer range is now `react` and `react-dom` ^19.3.1 and `@mui/material` ^9.5.0.
  React 18 and MUI 5 are no longer supported.
- Migrate to MUI 9 APIs: `slotProps.input` replaces `inputProps`, and `Switch`
  renders `role="switch"`.
- Match the main app visuals: accordion details padding, white accordion divider and
  Material expand icon, exact checked-checkbox icon path, switch thumb transition and
  dark-mode colors, and the `text-sm` body wrapper in `CardDefault`.
- Add `AccordionDefault`, `AlertInfo`, `AlertWarning`, `CardDefault`,
  `CheckboxDefault` and `SwitchDefault`.

## 0.1.0 - 2026-10-10

- Initial public release with `ButtonContained`, `ButtonOutlined` and
  `TablePaginationActions`.
- `TablePaginationActions` uses MUI's standard `onPageChange(event, page)` contract.
- Peer range covers React 18.2+ and React 19, after both were tested in
  Next.js consumer apps (Pages Router on React 18.2, App Router on React 19).
