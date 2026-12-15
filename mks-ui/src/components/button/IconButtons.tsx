"use client";
import { forwardRef } from "react";
import { IconButton } from "@mui/material";
import type { IconButtonProps } from "@mui/material";
import { composeSx } from "./buttonStyles.js";

export type IconButtonsProps = IconButtonProps;

const iconButtonSx = {
  borderRadius: "7px",
  fontWeight: "800",
  width: "100%",
} as const;

/**
 * Full-width MUI `IconButton` with a 7px radius. The hover colors come from the theme's
 * `MuiIconButton` override, so use `createMksTheme()` to match the main app.
 */
export const IconButtons = forwardRef<HTMLButtonElement, IconButtonsProps>(function IconButtons(
  { sx, ...rest },
  ref,
) {
  return <IconButton ref={ref} {...rest} sx={composeSx(iconButtonSx, sx)} />;
});
IconButtons.displayName = "IconButtons";
