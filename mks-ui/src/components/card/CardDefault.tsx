"use client";

import { forwardRef } from "react";
import { Card } from "@mui/material";
import type { CardProps } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";
import { CARD_SHADOW, cardTextBlockStyle } from "./cardStyles.js";

const baseCardSx = {
  borderRadius: "7px",
  overflow: "visible",
  boxShadow: CARD_SHADOW,
} as const;

/** MUI Card with the MKS default radius and elevation. */
export const CardDefault = forwardRef<HTMLDivElement, CardProps>(function CardDefault(
  { sx, children, ...rest },
  ref,
) {
  return (
    <Card ref={ref} {...rest} sx={composeSx(baseCardSx, sx)}>
      <div style={cardTextBlockStyle}>{children}</div>
    </Card>
  );
});

CardDefault.displayName = "CardDefault";
