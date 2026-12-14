import { Box, Typography } from "@mui/material";
import { useState } from "react";
import type { ReactNode } from "react";

export interface SwatchProps {
  /** CSS color. */
  color: string;
  /** Primary label, shown in bold. */
  name: string;
  /** Code that reads this color, copied when the swatch is clicked. */
  token: string;
}

/** Color tile. Clicking it copies the token. */
export function Swatch({ color, name, token }: SwatchProps) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(token).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    });
  };
  return (
    <Box
      component="button"
      type="button"
      onClick={copy}
      aria-label={`Copy ${token}`}
      sx={{
        all: "unset",
        boxSizing: "border-box",
        cursor: "pointer",
        borderRadius: "8px",
        border: "1px solid #E0E0E0",
        overflow: "hidden",
        backgroundColor: "#fff",
        "&:focus-visible": { outline: "2px solid #00529C" },
      }}
    >
      <Box sx={{ height: 64, backgroundColor: color, borderBottom: "1px solid #E0E0E0" }} />
      <Box sx={{ p: 1.25 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, wordBreak: "break-word" }}>{name}</Typography>
        <Typography variant="body2" sx={{ color: "#4F4F4F", fontFamily: "monospace" }}>{color}</Typography>
        <Typography variant="body2" sx={{ color: "#999999", fontFamily: "monospace", wordBreak: "break-word" }}>
          {copied ? "Copied" : token}
        </Typography>
      </Box>
    </Box>
  );
}

/** Responsive grid for swatches. */
export function SwatchGrid({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(168px, 1fr))", gap: 1.5, my: 2 }}>
      {children}
    </Box>
  );
}
