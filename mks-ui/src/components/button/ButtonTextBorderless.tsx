"use client";
import { forwardRef } from "react";
import { Button } from "@mui/material";
import type { ButtonProps, SxProps, Theme } from "@mui/material";
import {
  BUTTON_COLORS,
  TEXT_BUTTON_PADDING,
  WHITE,
  baseButtonSx,
  composeSx,
  disabledButtonSx,
} from "./buttonStyles.js";

export type ButtonTextColorType = "primary" | "secondary" | "default" | "danger";

export interface ButtonTextBorderlessProps extends Omit<ButtonProps, "variant"> {
  /**
   * Brand color. `primary` and `secondary` also color the text; all four fill the background on
   * hover. When omitted, MUI's own text button style is used.
   */
  colorType?: ButtonTextColorType;
}

function textSx(colorType: ButtonTextColorType | undefined): SxProps<Theme> {
  const color = colorType === undefined ? undefined : BUTTON_COLORS[colorType];
  const coloredText = colorType === "primary" || colorType === "secondary";
  return {
    ...baseButtonSx,
    padding: TEXT_BUTTON_PADDING,
    ...(coloredText && color !== undefined ? { color } : {}),
    // mks_webapp fills the hover background but leaves the text color unchanged, which makes the
    // label invisible for primary and secondary. The text turns white here instead.
    ...(color === undefined ? {} : { "&:hover": { backgroundColor: color, color: WHITE } }),
    "&:disabled": disabledButtonSx,
  };
}

/** Borderless MUI text `Button` with the MKS brand colors, for low-emphasis actions. */
export const ButtonTextBorderless = forwardRef<HTMLButtonElement, ButtonTextBorderlessProps>(
  function ButtonTextBorderless({ colorType, sx, ...rest }, ref) {
    return <Button ref={ref} variant="text" {...rest} sx={composeSx(textSx(colorType), sx)} />;
  },
);
ButtonTextBorderless.displayName = "ButtonTextBorderless";
