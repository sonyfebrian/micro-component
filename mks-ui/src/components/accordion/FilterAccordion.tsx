"use client";
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { CARD_SHADOW } from "../card/cardStyles.js";
import { ExpandMoreIcon, SearchIcon } from "./icons.js";

export interface FilterAccordionProps {
  /** Content shown under the header. */
  children?: ReactNode;
  /** Header title, shown in bold. */
  title?: ReactNode;
  /** Text at the right end of the header. */
  titleSecondary?: ReactNode;
  /** `undefined` shows a search icon, `null` shows no icon, any element replaces the icon. */
  icon?: ReactNode;
  /** Header background. Defaults to `#084F8C`. */
  customHeader?: string;
  /** Header text color. Defaults to white. */
  colorText?: string;
  /** Icon color. Defaults to the text color. */
  colorIcon?: string;
  /** Starts collapsed. Ignored when `expandable` is `false`. */
  isClose?: boolean;
  /** `right` pushes the title to the right end of the header. */
  align?: "left" | "right";
  /** `true` gives the panel the card shadow, `false` gives it a thin grey border instead. */
  boxShadow?: boolean;
  /** `false` renders a header and content that cannot be collapsed. */
  expandable?: boolean;
}

/** Collapsible panel with a blue header bar, used for filter forms and grouped content. */
export function FilterAccordion({
  children,
  title,
  titleSecondary,
  icon,
  customHeader,
  colorText,
  colorIcon,
  isClose,
  align = "left",
  boxShadow = true,
  expandable = true,
}: FilterAccordionProps) {
  const wrapperSx = {
    boxShadow: boxShadow ? CARD_SHADOW : "none",
    border: boxShadow ? "none !important" : "1px solid #ededed",
    marginBottom: "1.5rem",
    "&.MuiAccordion-root:before": { backgroundColor: "white" },
    "&.MuiAccordion-rounded": { borderRadius: "7px 7px" },
  } as const;
  const headerBackground = customHeader || "#084F8C";
  const headerSx = {
    backgroundColor: headerBackground,
    border: `1px solid ${headerBackground}`,
    borderRadius: "7px 7px 0 0",
    color: colorText || "white",
  } as const;

  let iconNode: ReactNode;
  if (icon === null) iconNode = null;
  else if (icon) {
    iconNode = (
      <Box component="span" sx={{ display: "flex", alignItems: "center", color: colorIcon || "inherit" }}>
        {icon}
      </Box>
    );
  } else {
    iconNode = <SearchIcon sx={{ color: colorIcon || "inherit" }} />;
  }

  let justifyContent = "flex-start";
  if (align === "right") justifyContent = "flex-end";
  else if (titleSecondary) justifyContent = "space-between";

  const headerContent = (
    <Box sx={{ display: "flex", width: "100%", alignItems: "center", justifyContent, gap: 1 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {iconNode}
        {title ? (
          <Typography variant="subtitle1" sx={{ fontWeight: "700", color: colorText || "inherit" }}>
            {title}
          </Typography>
        ) : null}
      </Box>
      {titleSecondary ? (
        <Typography variant="subtitle2" sx={{ fontWeight: "500", color: colorText || "inherit" }}>
          {titleSecondary}
        </Typography>
      ) : null}
    </Box>
  );

  if (!expandable) {
    return (
      <Box sx={{ ...wrapperSx, borderRadius: "7px", overflow: "hidden" }}>
        <Box sx={{ ...headerSx, px: 2, py: 1.5 }}>{headerContent}</Box>
        <Box sx={{ px: 3, py: 2 }}>{children}</Box>
      </Box>
    );
  }

  return (
    <Accordion disableGutters sx={wrapperSx} defaultExpanded={!isClose}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: colorIcon || colorText || "white" }} />}
        sx={headerSx}
      >
        {headerContent}
      </AccordionSummary>
      <AccordionDetails sx={{ px: 3 }}>{children}</AccordionDetails>
    </Accordion>
  );
}
FilterAccordion.displayName = "FilterAccordion";
