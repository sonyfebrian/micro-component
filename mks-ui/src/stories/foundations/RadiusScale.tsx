import { Box, Typography, useTheme } from "@mui/material";
import { FoundationTheme } from "./FoundationTheme.js";

const RADII = [
  { px: 6, token: "Switch thumb, LinearProgress", note: "Small details" },
  { px: 7, token: "theme.shape.borderRadius", note: "Buttons, CardDefault, and everything MUI rounds by default" },
  { px: 8, token: "Alert, Accordion summary, Switch track", note: "Panels and banners" },
] as const;

function Scale() {
  const theme = useTheme();
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 3, my: 3 }}>
      {RADII.map((radius) => (
        <Box key={radius.px}>
          <Box sx={{ height: 88, backgroundColor: "#EAF3FA", border: "1px solid #00529C", borderRadius: `${radius.px}px` }} />
          <Typography variant="body2" sx={{ fontWeight: 600, mt: 1 }}>
            {radius.px}px{radius.px === theme.shape.borderRadius ? " (default)" : ""}
          </Typography>
          <Typography variant="body2" sx={{ color: "#4F4F4F" }}>{radius.token}</Typography>
          <Typography variant="body2" sx={{ color: "#999999" }}>{radius.note}</Typography>
        </Box>
      ))}
    </Box>
  );
}

/** Corner radii used by the MKS components. */
export function RadiusScale() {
  return (
    <FoundationTheme>
      <Scale />
    </FoundationTheme>
  );
}
