import { Box, Typography, useTheme } from "@mui/material";
import { FoundationTheme } from "./FoundationTheme.js";

const STEPS = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8] as const;
const USED_BY: Record<number, string> = {
  2: "MuiCardHeader vertical padding is 16px",
  3: "AccordionDefault details padding, MuiCardContent padding (24px)",
};

function Scale() {
  const theme = useTheme();
  return (
    <Box sx={{ my: 3, display: "grid", gap: 1.5 }}>
      {STEPS.map((step) => (
        <Box key={step} sx={{ display: "grid", gridTemplateColumns: "140px 64px 1fr", alignItems: "center", gap: 2 }}>
          <Typography variant="body2" sx={{ fontFamily: "monospace" }}>theme.spacing({step})</Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{theme.spacing(step)}</Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ height: 16, width: theme.spacing(step), backgroundColor: "#00529C", borderRadius: "2px", flexShrink: 0 }} />
            {USED_BY[step] ? <Typography variant="body2" sx={{ color: "#4F4F4F" }}>{USED_BY[step]}</Typography> : null}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

/** MUI's 8px spacing unit, which the MKS theme keeps. */
export function SpacingScale() {
  return (
    <FoundationTheme>
      <Scale />
    </FoundationTheme>
  );
}
