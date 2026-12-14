import { Box, Typography, useTheme } from "@mui/material";
import { FoundationTheme } from "./FoundationTheme.js";

const VARIANTS = ["h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "button"] as const;

function Scale() {
  const theme = useTheme();
  return (
    <Box sx={{ my: 2, border: "1px solid #E0E0E0", borderRadius: "8px", overflow: "hidden" }}>
      <Box sx={{ p: 2, backgroundColor: "#F7F7F7", borderBottom: "1px solid #E0E0E0" }}>
        <Typography variant="body2" sx={{ fontFamily: "monospace" }}>{theme.typography.fontFamily}</Typography>
      </Box>
      {VARIANTS.map((variant) => {
        const style = theme.typography[variant];
        return (
          <Box
            key={variant}
            sx={{
              display: "grid",
              gridTemplateColumns: "minmax(120px, 160px) 1fr minmax(180px, 240px)",
              gap: 2,
              alignItems: "center",
              p: 2,
              borderBottom: "1px solid #E0E0E0",
              "&:last-child": { borderBottom: 0 },
            }}
          >
            <Typography variant="body2" sx={{ fontFamily: "monospace", color: "#4F4F4F" }}>{variant}</Typography>
            <Typography variant={variant} component="div">The quick brown fox jumps over the lazy dog</Typography>
            <Typography variant="body2" sx={{ fontFamily: "monospace", color: "#4F4F4F" }}>
              {style.fontSize} / {style.lineHeight ?? "normal"} / {style.fontWeight}
              {variant === "button" ? ` / ${style.textTransform}` : ""}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}

/** Every typography variant the MKS theme defines, rendered with the real font settings. */
export function TypographyScale() {
  return (
    <FoundationTheme>
      <Scale />
    </FoundationTheme>
  );
}
