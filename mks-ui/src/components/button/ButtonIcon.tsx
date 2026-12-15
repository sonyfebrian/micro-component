"use client";
import { forwardRef } from "react";
import { Button } from "@mui/material";
import type { ButtonProps, SxProps, Theme } from "@mui/material";
import { composeSx, themeButtonRootSx } from "./buttonStyles.js";

export type ButtonIconProps = ButtonProps;

const iconSx: SxProps<Theme> = {
  ...themeButtonRootSx,
  padding: "10px 16px",
  borderRadius: "7px",
  width: "57px",
  height: "36px",
};

/** Small fixed-size (57 x 36) MUI `Button` for a single icon. Outlined unless `variant` is set. */
export const ButtonIcon = forwardRef<HTMLButtonElement, ButtonIconProps>(function ButtonIcon(
  { sx, variant = "outlined", ...rest },
  ref,
) {
  return <Button ref={ref} size="small" {...rest} variant={variant} sx={composeSx(iconSx, sx)} />;
});
ButtonIcon.displayName = "ButtonIcon";
