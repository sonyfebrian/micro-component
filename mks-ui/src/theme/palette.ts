import type { PaletteOptions } from "@mui/material";

/**
 * Light palette of the mks_webapp MUI theme: baselightTheme in DefaultColors.jsx
 * merged with the BLUE_THEME entry of LightThemeColors.jsx.
 * The webapp never switches to its dark palette, so no dark variant is shipped.
 */
export const mksPalette = {
  mode: "light",
  primary: {
    main: "#00529C",
    light: "#EAF5FF",
    dark: "#4570EA",
    contrastText: "#ffffff",
  },
  secondary: {
    main: "#49BEFF",
    light: "#E8F7FF",
    dark: "#23afdb",
    contrastText: "#ffffff",
  },
  success: {
    main: "#13DEB9",
    light: "#E6FFFA",
    dark: "#02B3A9",
    contrastText: "#ffffff",
  },
  info: {
    main: "#539BFF",
    light: "#EBF3FE",
    dark: "#1682D4",
    contrastText: "#ffffff",
  },
  error: {
    main: "#d32f2f",
    light: "#FDEDE8",
    dark: "#f3704D",
    contrastText: "#ffffff",
  },
  warning: {
    main: "#FFAE1F",
    light: "#FEF5E5",
    dark: "#AE8E59",
    contrastText: "#ffffff",
  },
  grey: {
    100: "#F2F6FA",
    200: "#EAEFF4",
    300: "#DFE5EF",
    400: "#7C8FAC",
    500: "#5A6A85",
    600: "#2A3547",
  },
  text: {
    primary: "#2A3547",
    secondary: "#2A3547",
  },
  action: {
    disabledBackground: "rgba(73,82,88,0.12)",
    hoverOpacity: 0.02,
    hover: "#f6f9fc",
  },
  divider: "#e5eaef",
} satisfies PaletteOptions;
