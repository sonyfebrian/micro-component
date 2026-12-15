"use client";
import { forwardRef } from "react";
import { Card, CardHeader } from "@mui/material";
import type { CardProps } from "@mui/material";
import type { ReactNode } from "react";
import { composeSx } from "../button/buttonStyles.js";
import { cardTextBlockStyle } from "./cardStyles.js";

export interface CardWithBlueHeaderProps extends Omit<CardProps, "title"> {
  /** Header title, shown as an `h6` in white. */
  label?: ReactNode;
  /** Element before the title. */
  icon?: ReactNode;
}

const baseSx = { borderRadius: "20px", overflow: "visible" } as const;

/** Outlined card with a solid blue header bar. */
export const CardWithBlueHeader = forwardRef<HTMLDivElement, CardWithBlueHeaderProps>(
  function CardWithBlueHeader({ children, icon, label, sx, ...rest }, ref) {
    return (
      <Card ref={ref} variant="outlined" {...rest} sx={composeSx(baseSx, sx)}>
        <CardHeader
          sx={{ background: "#084F8C", color: "#FFFFFF" }}
          avatar={icon}
          title={label}
          slotProps={{ title: { variant: "h6" } }}
        />
        <div style={cardTextBlockStyle}>{children}</div>
      </Card>
    );
  },
);
CardWithBlueHeader.displayName = "CardWithBlueHeader";
