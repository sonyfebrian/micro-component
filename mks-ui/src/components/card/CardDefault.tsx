"use client";

import { forwardRef } from "react";
import { Card } from "@mui/material";
import type { CardProps } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";

const baseCardSx = {
  borderRadius: "7px",
  overflow: "visible",
  boxShadow: "rgb(145 158 171 / 30%) 0px 0px 2px 0px, rgb(145 158 171 / 12%) 0px 12px 24px -4px",
} as const;

/** MUI Card with the MKS default radius and elevation. */
export const CardDefault = forwardRef<HTMLDivElement, CardProps>(function CardDefault(
  { sx, children, ...rest },
  ref,
) {
  return (
    <Card ref={ref} {...rest} sx={composeSx(baseCardSx, sx)}>
      <div style={{ fontSize: "0.875rem", lineHeight: "1.25rem" }}>{children}</div>
    </Card>
  );
});

CardDefault.displayName = "CardDefault";
