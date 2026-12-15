"use client";
import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import type { ComponentPropsWithoutRef } from "react";
import { composeSx } from "../button/buttonStyles.js";

export interface TextLabelProps extends ComponentPropsWithoutRef<"p"> {
  sx?: SxProps<Theme>;
}

const baseSx = { fontWeight: 600, fontSize: "1rem", lineHeight: "1.5rem", my: 1 } as const;

/** Bold 16px paragraph used as a field or section label, with 8px vertical margin. */
export function TextLabel({ sx, ...rest }: TextLabelProps) {
  return <Box component="p" {...rest} sx={composeSx(baseSx, sx)} />;
}
TextLabel.displayName = "TextLabel";
