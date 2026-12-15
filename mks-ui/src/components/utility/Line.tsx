"use client";
import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";

export interface LineProps {
  /** Line color. */
  color?: string;
  /** Draws a 2px dashed line instead of a solid 2px bar. */
  dashed?: boolean;
  sx?: SxProps<Theme>;
}

/** Full-width horizontal rule with 16px vertical margin that spans four grid columns. */
export function Line({ color = "#EDEEF0", dashed = false, sx }: LineProps) {
  return (
    <Box
      aria-hidden="true"
      sx={composeSx(
        {
          my: 2,
          width: "100%",
          gridColumn: "span 4",
          height: dashed ? 0 : "2px",
          borderTop: dashed ? `2px dashed ${color}` : "none",
          backgroundColor: dashed ? "transparent" : color,
          borderRadius: dashed ? 0 : "9999px",
        },
        sx,
      )}
    />
  );
}
Line.displayName = "Line";
