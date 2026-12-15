"use client";
import { forwardRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { Box, Button, Popover, darken } from "@mui/material";
import type { ButtonProps, SxProps, Theme } from "@mui/material";
import {
  TEXT_BUTTON_PADDING,
  WHITE,
  baseButtonSx,
  composeSx,
  disabledButtonSx,
} from "./buttonStyles.js";

export type ButtonDefaultModel = "fill" | "outline" | "text";

export interface ButtonPopoverControls {
  /** Closes the popover. */
  close: () => void;
}

export interface ButtonDefaultProps extends Omit<ButtonProps, "variant" | "color" | "popover"> {
  /** `fill` is a solid button, `outline` has a border, `text` has neither. */
  model: ButtonDefaultModel;
  /** Hex, rgb or hsl color: the fill for `fill`, the text and border for `outline` and `text`. */
  color?: string;
  /** Opens a popover under the button on click. */
  popover?: boolean;
  /** Popover content. Receives `{ close }`. Shows a short notice when omitted. */
  popoverContent?: (controls: ButtonPopoverControls) => ReactNode;
  /** Minimum width of the popover. */
  popoverWidth?: string;
}

const DEFAULT_COLOR = "#00529C";

function defaultSx(model: ButtonDefaultModel, color: string): SxProps<Theme> {
  const isFill = model === "fill";
  const pressed = isFill ? darken(color, 0.1) : darken(WHITE, 0.1);
  let hoverBackground = darken(WHITE, 0.02);
  if (isFill) hoverBackground = darken(color, 0.1);
  else if (model === "outline") hoverBackground = darken(WHITE, 0.1);
  return {
    ...baseButtonSx,
    padding: TEXT_BUTTON_PADDING,
    width: "100%",
    backgroundColor: isFill ? color : WHITE,
    color: isFill ? WHITE : color,
    ...(model === "outline" ? { border: `1px solid ${color}` } : {}),
    "&:hover": {
      backgroundColor: hoverBackground,
      color: isFill ? WHITE : darken(color, 0.1),
    },
    "&:active": { backgroundColor: pressed },
    "&:disabled": disabledButtonSx,
  };
}

/**
 * The button used all over the main app: a full-width MUI text-variant `Button` styled as
 * `fill`, `outline` or `text`, optionally opening a popover.
 */
export const ButtonDefault = forwardRef<HTMLButtonElement, ButtonDefaultProps>(function ButtonDefault(
  {
    model,
    color = DEFAULT_COLOR,
    sx,
    onClick,
    popover = false,
    popoverContent,
    popoverWidth = "300px",
    children,
    ...rest
  },
  ref,
) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (popover) setAnchorEl(event.currentTarget);
    onClick?.(event);
  };
  const close = () => setAnchorEl(null);

  return (
    <>
      <Button ref={ref} {...rest} sx={composeSx(defaultSx(model, color), sx)} onClick={handleClick}>
        {children}
      </Button>
      {popover ? (
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={close}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
          <Box sx={{ p: 2, minWidth: popoverWidth }}>
            {popoverContent ? popoverContent({ close }) : <div>Tidak ada konten</div>}
          </Box>
        </Popover>
      ) : null}
    </>
  );
});
ButtonDefault.displayName = "ButtonDefault";
