import { Box, Typography, useTheme } from "@mui/material";
import { FoundationTheme } from "./FoundationTheme.js";

const USED_BY: Record<number, string> = {
  2: "Button hover on touch devices",
  3: "Button hover",
  6: "Button keyboard focus",
  8: "Button pressed",
  9: "CardDefault, Popover",
};

function Scale() {
  const theme = useTheme();
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 3, my: 3 }}>
      {theme.shadows.map((shadow, index) => (
        <Box key={shadow + index}>
          <Box sx={{ height: 72, borderRadius: "7px", backgroundColor: "#fff", boxShadow: shadow, border: index === 0 ? "1px dashed #E0E0E0" : 0 }} />
          <Typography variant="body2" sx={{ fontWeight: 600, mt: 1 }}>theme.shadows[{index}]</Typography>
          {USED_BY[index] ? <Typography variant="body2" sx={{ color: "#4F4F4F" }}>{USED_BY[index]}</Typography> : null}
        </Box>
      ))}
    </Box>
  );
}

/** The 25-step elevation scale of the MKS theme. */
export function ShadowScale() {
  return (
    <FoundationTheme>
      <Scale />
    </FoundationTheme>
  );
}
