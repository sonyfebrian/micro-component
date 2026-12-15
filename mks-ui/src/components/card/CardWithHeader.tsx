"use client";
import { forwardRef } from "react";
import { Box, Card, CardHeader } from "@mui/material";
import type { CardProps } from "@mui/material";
import type { ReactNode } from "react";
import { composeSx } from "../button/buttonStyles.js";
import { CARD_SHADOW, cardTextBlockStyle } from "./cardStyles.js";

export interface CardWithHeaderProps extends Omit<CardProps, "title"> {
  /** Header title. */
  label?: ReactNode;
  /** Element before the title. */
  icon?: ReactNode;
  /** Element at the right end of the header row, vertically centered. */
  endComponent?: ReactNode;
  /** Background of the header. A colored header also gets 12px padding and 7px radius. */
  colorHeader?: string;
}

const baseSx = {
  borderRadius: "7px",
  px: 3,
  pb: 4,
  overflow: "visible",
  boxShadow: CARD_SHADOW,
} as const;

/** Card with a titled header row, an optional end component, and the content below. */
export const CardWithHeader = forwardRef<HTMLDivElement, CardWithHeaderProps>(function CardWithHeader(
  { children, icon, label, endComponent, colorHeader, sx, ...rest },
  ref,
) {
  return (
    <Card ref={ref} {...rest} sx={composeSx(baseSx, sx)}>
      <Box sx={{ display: "flex", justifyContent: "space-between", paddingY: "24px" }}>
        <CardHeader
          sx={{
            background: colorHeader ?? "#FFFFFF",
            p: colorHeader ? "12px" : 0,
            borderRadius: colorHeader ? "7px" : 0,
            color: "#084F8C",
            width: "100%",
          }}
          avatar={icon}
          title={label}
        />
        {endComponent ? <Box sx={{ display: "flex", alignItems: "center" }}>{endComponent}</Box> : null}
      </Box>
      <div style={cardTextBlockStyle}>{children}</div>
    </Card>
  );
});
CardWithHeader.displayName = "CardWithHeader";
