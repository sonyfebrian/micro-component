import type { Theme } from "@mui/material";

type PaletteColorKey = "primary" | "secondary" | "success" | "error" | "info" | "warning";

/** Hover treatment shared by the colored button variants: solid fill with white text. */
function solidOnHover(theme: Theme, key: PaletteColorKey) {
  return { "&:hover": { backgroundColor: theme.palette[key].main, color: "white" } };
}

/**
 * Component overrides of the mks_webapp MUI theme (src/utils/theme/Components.jsx).
 *
 * Left out on purpose:
 * - Overrides that MUI 9 no longer applies. MuiButton only reads root, text, outlined,
 *   contained and size keys, so textPrimary, outlinedPrimary and the other color-variant
 *   keys do nothing. MuiAlert only reads root, filled, outlined and standard, so
 *   standardInfo, filledSuccess and the like do nothing either.
 * - MuiGridItem and MuiTimelineConnector, which are not MUI core components.
 * - MuiCssBaseline rules for the rich text editor, charts, marquee animations, the login
 *   page, the emoji picker, scrollbars and utility classes that no webapp file uses.
 *   Only the global rules that affect MUI components and the page baseline are kept.
 */
export function createMksComponents(theme: Theme): NonNullable<Theme["components"]> {
  return {
    MuiCssBaseline: {
      styleOverrides: {
        "*": { boxSizing: "border-box" },
        html: { height: "100%", width: "100%" },
        a: { textDecoration: "none" },
        body: { height: "100%", margin: 0, padding: 0 },
        "#root": { height: "100%" },
        hr: {
          height: "1px",
          border: 0,
          borderTop: `1px solid ${theme.palette.divider}`,
        },
        ".border-none": { border: "0px", td: { border: "0px" } },
        pre: { background: `${theme.palette.grey[100]} !important` },
        ".MuiBox-root": { borderRadius: theme.shape.borderRadius },
        ".MuiCardHeader-action": { alignSelf: "center !important" },
        ".MuiAlert-root .MuiAlert-icon": { color: "inherit!important" },
        ".cursor-pointer": { cursor: "pointer" },
      },
    },
    MuiButtonGroup: { styleOverrides: { root: { boxShadow: "none" } } },
    MuiAccordion: {
      styleOverrides: { root: { ":before": { backgroundColor: theme.palette.grey[100] } } },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiStepConnector: { styleOverrides: { line: { borderColor: theme.palette.divider } } },
    MuiFab: {
      styleOverrides: {
        root: { boxShadow: "none" },
        sizeSmall: { width: 30, height: 30, minHeight: 30 },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: theme.palette.primary.light,
            color: theme.palette.primary.main,
          },
        },
        colorPrimary: solidOnHover(theme, "primary"),
        colorSecondary: solidOnHover(theme, "secondary"),
        colorSuccess: solidOnHover(theme, "success"),
        colorError: solidOnHover(theme, "error"),
        colorWarning: solidOnHover(theme, "warning"),
        colorInfo: solidOnHover(theme, "info"),
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", boxShadow: "none" },
        text: {
          padding: "5px 15px",
          "&:hover": {
            backgroundColor: theme.palette.primary.light,
            color: theme.palette.primary.main,
          },
        },
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        root: { padding: "16px 24px" },
        title: { fontSize: "1.125rem" },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { width: "100%", padding: "15px", backgroundImage: "none" },
      },
    },
    MuiCardContent: { styleOverrides: { root: { padding: "24px" } } },
    MuiTableCell: {
      styleOverrides: { root: { borderBottom: `1px solid ${theme.palette.divider}` } },
    },
    MuiTableRow: {
      styleOverrides: { root: { "&:last-child td": { borderBottom: 0 } } },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { backgroundColor: theme.palette.grey[200], borderRadius: "6px" },
      },
    },
    MuiDivider: { styleOverrides: { root: { borderColor: theme.palette.divider } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600, fontSize: "0.75rem" } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor:
              theme.palette.mode === "dark" ? theme.palette.grey[200] : theme.palette.grey[300],
          },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: theme.palette.grey[300] },
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: { root: { "& .MuiOutlinedInput-root": { padding: "4px 9px" } } },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { color: theme.palette.background.paper, background: theme.palette.text.primary },
      },
    },
    MuiDrawer: { styleOverrides: { paper: { borderColor: `${theme.palette.divider}` } } },
    MuiDialogTitle: { styleOverrides: { root: { fontSize: "1.25rem" } } },
    MuiPopover: { styleOverrides: { paper: { boxShadow: theme.shadows[9] } } },
  };
}
