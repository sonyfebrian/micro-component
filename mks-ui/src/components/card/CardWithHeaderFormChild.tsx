"use client";
import { forwardRef } from "react";
import { Box, Card, CardHeader } from "@mui/material";
import type { CardProps } from "@mui/material";
import type { ReactNode } from "react";
import { composeSx } from "../button/buttonStyles.js";
import { cardTextBlockStyle } from "./cardStyles.js";

export interface CardWithHeaderFormChildProps extends Omit<CardProps, "title"> {
  /** Header title, shown as an `h6`. */
  label?: ReactNode;
  /** Element before the title. */
  icon?: ReactNode;
  /** Element at the right end of the header row, vertically centered. */
  endComponent?: ReactNode;
}

const baseSx = {
  borderRadius: "7px",
  margin: "20px 0",
  padding: "5px 20px",
  overflow: "visible",
} as const;

/** Outlined card with a blue title and an optional end component, for sections inside a form. */
export const CardWithHeaderFormChild = forwardRef<HTMLDivElement, CardWithHeaderFormChildProps>(
  function CardWithHeaderFormChild({ children, icon, label, endComponent, sx, ...rest }, ref) {
    return (
      <Card ref={ref} variant="outlined" {...rest} sx={composeSx(baseSx, sx)}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <CardHeader
            sx={{ background: "#FFFFFF", color: "#084F8C", px: 0 }}
            avatar={icon}
            title={label}
            slotProps={{ title: { variant: "h6" } }}
          />
          {endComponent ? <Box sx={{ display: "flex", alignItems: "center" }}>{endComponent}</Box> : null}
        </Box>
        <div style={cardTextBlockStyle}>{children}</div>
      </Card>
    );
  },
);
CardWithHeaderFormChild.displayName = "CardWithHeaderFormChild";
