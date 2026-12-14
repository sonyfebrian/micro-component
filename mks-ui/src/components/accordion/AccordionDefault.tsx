"use client";

import { Accordion, AccordionDetails, AccordionSummary, Typography } from "@mui/material";
import { createSvgIcon } from "@mui/material";
import type { ReactNode } from "react";
import type { AccordionProps, SxProps, Theme } from "@mui/material";
import { composeSx } from "../button/buttonStyles.js";

const baseAccordionSx = {
  border: "none",
  boxShadow: "none",
  "&.MuiAccordion-root:before": { backgroundColor: "white" },
} as const;

const baseSummarySx = {
  backgroundColor: "#EAF3FA",
  border: "1px solid #EAF3FA",
  borderRadius: "8px",
  minHeight: "64px",
  "&.Mui-expanded": { minHeight: "64px" },
  "& .MuiAccordionSummary-content.Mui-expanded": { margin: "12px 0" },
} as const;

const baseDetailsSx = { px: 3 } as const;
// Same path data as @mui/icons-material ExpandMore, which the mks_webapp
// component used. Inlined so the package does not need @mui/icons-material.
const ExpandMoreIcon = /* @__PURE__ */ createSvgIcon(
  <path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z" />,
  "ExpandMore",
);

export interface AccordionDefaultProps extends Omit<AccordionProps, "children" | "title"> {
  children?: ReactNode;
  title: ReactNode;
  icon?: ReactNode;
  expandIcon?: ReactNode;
  summarySx?: SxProps<Theme>;
  detailsSx?: SxProps<Theme>;
}

/** MUI Accordion with the MKS summary treatment and an internal default chevron. */
export function AccordionDefault({
  children,
  title,
  icon,
  expandIcon = <ExpandMoreIcon />,
  summarySx,
  detailsSx,
  sx,
  ...rest
}: AccordionDefaultProps) {
  return (
    <Accordion {...rest} disableGutters sx={composeSx(baseAccordionSx, sx)}>
      <AccordionSummary expandIcon={expandIcon} sx={composeSx(baseSummarySx, summarySx)}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{title}</Typography>
        {icon ? <span style={{ marginLeft: 8, color: "#00871F" }}>{icon}</span> : null}
      </AccordionSummary>
      <AccordionDetails sx={composeSx(baseDetailsSx, detailsSx)}>{children}</AccordionDetails>
    </Accordion>
  );
}

AccordionDefault.displayName = "AccordionDefault";
