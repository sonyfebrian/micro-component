"use client";
import { forwardRef } from "react";
import { Card } from "@mui/material";
import type { CardProps } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";
import { cardTextBlockStyle } from "./cardStyles.js";

const baseSx = { borderRadius: "7px", backgroundColor: "#EAF3FA" } as const;

/** Outlined, light blue card for short notices. */
export const CardNotification = forwardRef<HTMLDivElement, CardProps>(function CardNotification(
  { children, sx, ...rest },
  ref,
) {
  return (
    <Card ref={ref} variant="outlined" {...rest} sx={composeSx(baseSx, sx)}>
      <div style={cardTextBlockStyle}>{children}</div>
    </Card>
  );
});
CardNotification.displayName = "CardNotification";
