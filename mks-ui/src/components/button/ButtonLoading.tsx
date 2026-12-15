"use client";
import { forwardRef } from "react";
import { Button } from "@mui/material";
import type { ButtonProps, SxProps, Theme } from "@mui/material";
import { BUTTON_SHADOWS, WHITE, composeSx, themeButtonRootSx } from "./buttonStyles.js";

export type ButtonLoadingProps = Omit<ButtonProps, "variant">;

const loadingSx: SxProps<Theme> = {
  ...themeButtonRootSx,
  borderRadius: "7px",
  width: "100%",
  color: WHITE,
  "&:hover": {
    boxShadow: BUTTON_SHADOWS.hover,
    "@media (hover: none)": { boxShadow: BUTTON_SHADOWS.touchHover },
  },
  "&:active": { boxShadow: BUTTON_SHADOWS.active },
  "&.Mui-focusVisible": { boxShadow: BUTTON_SHADOWS.focusVisible },
  "& .MuiButton-loadingIndicator": { color: WHITE },
};

/**
 * Full-width contained `Button` with a white loading indicator. Set `loading` to show the
 * indicator and disable the button. The background comes from the theme's primary color.
 */
export const ButtonLoading = forwardRef<HTMLButtonElement, ButtonLoadingProps>(function ButtonLoading(
  { sx, ...rest },
  ref,
) {
  return <Button ref={ref} variant="contained" {...rest} sx={composeSx(loadingSx, sx)} />;
});
ButtonLoading.displayName = "ButtonLoading";
