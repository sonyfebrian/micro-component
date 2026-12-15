"use client";
import { forwardRef } from "react";
import { Box, Card } from "@mui/material";
import type { CardProps } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";
import { CARD_SHADOW, cardTextBlockStyle } from "./cardStyles.js";

export interface CardWithoutHeaderProps extends CardProps {
  /** Background color. */
  bgColor?: string;
}

/** Card without a header: a tinted, full-height panel that stacks its content with 20px vertical padding. */
export const CardWithoutHeader = forwardRef<HTMLDivElement, CardWithoutHeaderProps>(
  function CardWithoutHeader({ children, bgColor = "#eaf3fa", sx, ...rest }, ref) {
    const base = {
      borderRadius: "7px",
      overflow: "visible",
      backgroundColor: bgColor,
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "space-between",
      boxShadow: CARD_SHADOW,
    } as const;
    return (
      <Card ref={ref} {...rest} sx={composeSx(base, sx)}>
        <Box
          sx={{
            borderRadius: "7px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "left",
            alignItems: "start",
            paddingY: "20px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ ...cardTextBlockStyle, width: "100%" }}>{children}</div>
        </Box>
      </Card>
    );
  },
);
CardWithoutHeader.displayName = "CardWithoutHeader";
