/**
 * Brand colors of mks_webapp (theme.extend.colors in tailwind.config.js). The keys are the
 * Tailwind color names, so `bg-briBlue` in the webapp maps to `mksBrandColors.briBlue`.
 * `tools/compare-webapp-theme.mjs` checks these values against the webapp.
 */
export const mksBrandColors = {
  briBlue: "#1177CB",
  briLightBlue: "#EAF3FA",
  briHighlightBlue: "#072B59",
  briTypingBlue: "#1078CA",
  briMainBlue: "#084F8C",
  briDarkBlue: "#072B59",
  briBlackBlue: "#051426",
  briOrange: "#E37519",
  briDarkOrange: "#D95204",
  briBlack: "#303030",
  briGrayForm: "#4F4F4F",
  briGray1: "#999999",
  briGray2: "#E0E0E0",
  briPageBG: "#F2F2F2",
  briGray3: "#F7F7F7",
  briGray4: "#FCFCFC",
  briWhite: "#FFFFFF",
  briRed: "#D64748",
  briLightRed: "#F9BFBF",
  briYellow: "#FFD800",
  briLightYellow: "#FEFFCC",
  briGreen: "#00871F",
  briLightGreen: "#D5F6E3",
} as const;

export type MksBrandColorName = keyof typeof mksBrandColors;
