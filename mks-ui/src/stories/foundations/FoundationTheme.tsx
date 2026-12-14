import { Box, ThemeProvider } from "@mui/material";
import type { ReactNode } from "react";
import { createMksTheme } from "../../index.js";

const theme = createMksTheme();

/** Docs pages render outside story decorators, so Foundations pages provide the theme themselves. */
export function FoundationTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ color: "text.primary", fontFamily: theme.typography.fontFamily }}>{children}</Box>
    </ThemeProvider>
  );
}
