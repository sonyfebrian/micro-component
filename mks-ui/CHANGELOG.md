# Changelog
## Unreleased
- Add `createMksTheme()` and `mksThemeOptions`, a copy of the main app's light MUI theme
  (palette, `BRIDigitalText` typography, 7px radius, shadows, component overrides).
- `ButtonOutlined` without `colorType` no longer sets hover colors, matching the main app on MUI 9.
- Add `mksBrandColors`, the 23 Tailwind brand colors of the main app.
- Storybook previews components with the MKS theme. The light/dark toggle is removed.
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
