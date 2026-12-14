import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@mui/material";
import { describe, expect, it } from "vitest";
import { ButtonContained } from "../components/button/ButtonContained.js";
import { CardDefault } from "../components/card/CardDefault.js";
import { cssRulesFor } from "../test-utils/css.js";
import { mksBrandColors } from "./brandColors.js";
import { createMksTheme, mksThemeOptions } from "./createMksTheme.js";

describe("createMksTheme", () => {
  it("uses the mks_webapp palette, typography, radius and shadows", () => {
    const theme = createMksTheme();
    expect(theme.palette.mode).toBe("light");
    expect(theme.palette.primary.main).toBe("#00529C");
    expect(theme.palette.secondary.main).toBe("#49BEFF");
    expect(theme.palette.text.primary).toBe("#2A3547");
    expect(theme.palette.divider).toBe("#e5eaef");
    expect(theme.typography.fontFamily).toBe("BRIDigitalText, sans-serif");
    expect(theme.typography.body1.fontSize).toBe("0.875rem");
    expect(theme.shape.borderRadius).toBe(7);
    expect(theme.shadows).toHaveLength(25);
    expect(theme.shadows[9]).toBe("rgb(145 158 171 / 30%) 0px 0px 2px 0px, rgb(145 158 171 / 12%) 0px 12px 24px -4px");
  });

  it("attaches component overrides computed from the final theme", () => {
    const theme = createMksTheme({ palette: { primary: { main: "#123456" } } });
    expect(theme.components?.MuiButton?.styleOverrides).toMatchObject({
      root: { textTransform: "none", boxShadow: "none" },
    });
    expect(theme.components?.MuiIconButton?.styleOverrides).toMatchObject({
      colorPrimary: { "&:hover": { backgroundColor: "#123456" } },
    });
  });

  it("lets overrides replace the MKS override of the same component", () => {
    const theme = createMksTheme({ components: { MuiChip: { defaultProps: { size: "small" } } } });
    expect(theme.components?.MuiChip?.defaultProps).toEqual({ size: "small" });
    expect(theme.components?.MuiChip?.styleOverrides).toBeUndefined();
    expect(theme.components?.MuiDivider?.styleOverrides).toBeDefined();
  });

  it("exposes plain options for consumers that build their own theme", () => {
    expect(mksThemeOptions.palette.primary.main).toBe("#00529C");
    expect(mksThemeOptions.shadows).toHaveLength(25);
    expect("components" in mksThemeOptions).toBe(false);
  });

  it("keeps ButtonContained on the brand color and lets MUI paint the fallback from the palette", () => {
    render(
      <ThemeProvider theme={createMksTheme()}>
        <ButtonContained colorType="primary">Simpan</ButtonContained>
        <ButtonContained>Tema</ButtonContained>
      </ThemeProvider>,
    );
    expect(screen.getByRole("button", { name: "Simpan" })).toHaveStyle({ backgroundColor: "#00529C" });
    expect(cssRulesFor(screen.getByRole("button", { name: "Tema" })).toLowerCase()).toMatch(
      /--variant-containedbg:\s*#00529c/,
    );
  });

  it("gets its padding and width from the MuiCard override, so CardDefault needs this theme", () => {
    render(
      <ThemeProvider theme={createMksTheme()}>
        <CardDefault>Ringkasan</CardDefault>
      </ThemeProvider>,
    );
    const rules = cssRulesFor(screen.getByText("Ringkasan").parentElement as HTMLElement);
    expect(rules).toContain("padding:15px");
    expect(rules).toContain("width:100%");
  });

  it("exposes the 23 brand colors under their Tailwind names", () => {
    expect(Object.keys(mksBrandColors)).toHaveLength(23);
    expect(mksBrandColors.briBlue).toBe("#1177CB");
    expect(mksBrandColors.briGreen).toBe("#00871F");
  });
});
