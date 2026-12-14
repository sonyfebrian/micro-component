// The subpath keeps the MUI barrel out of Server Components, where webpack rejects it.
import { createTheme } from "@mui/material/styles";
import type { Theme, ThemeOptions } from "@mui/material/styles";
import { createMksComponents } from "./components.js";
import { mksPalette } from "./palette.js";
import { mksShadows } from "./shadows.js";
import { mksTypography } from "./typography.js";

/**
 * MKS theme options without component overrides: palette, typography, shadows,
 * border radius and direction. Use these to compose your own `createTheme` call.
 * Component overrides depend on the final theme, so they are added by `createMksTheme`.
 */
export const mksThemeOptions = {
  direction: "ltr",
  palette: mksPalette,
  shape: { borderRadius: 7 },
  shadows: mksShadows,
  typography: mksTypography,
} satisfies ThemeOptions;

/**
 * Creates the MKS MUI theme, equal to the theme mks_webapp builds in
 * src/utils/theme/Theme.jsx for light mode.
 *
 * Extra options are merged on top with MUI's `createTheme`. As in the webapp,
 * component overrides are attached after the theme exists, so `components` passed
 * in `overrides` replace the MKS override of the same component name.
 */
export function createMksTheme(...overrides: ThemeOptions[]): Theme {
  const theme = createTheme(mksThemeOptions, ...overrides);
  theme.components = { ...createMksComponents(theme), ...theme.components };
  return theme;
}
