"use client";
import { Box } from "@mui/material";
import type { ReactNode } from "react";

export interface DetailRowProps {
  /** Left column. */
  label: ReactNode;
  /** Right column. An empty value is shown as "-". */
  value?: ReactNode;
  /** Upper-cases the value. */
  isCapitalize?: boolean;
}

/** A "label : value" row on a three-column grid. */
export function DetailRow({ label, value, isCapitalize = false }: DetailRowProps) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 1 }}>
      <Box sx={{ p: 1 }}>{label}</Box>
      <Box sx={{ p: 1, textAlign: "right" }}>:</Box>
      <Box sx={{ p: 1, fontWeight: 600, ...(isCapitalize ? { textTransform: "uppercase" } : {}) }}>
        {value || "-"}
      </Box>
    </Box>
  );
}
DetailRow.displayName = "DetailRow";
