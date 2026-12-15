import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ButtonIcon } from "./ButtonIcon.js";
import { ButtonLoading } from "./ButtonLoading.js";
import { ButtonTextBorderless } from "./ButtonTextBorderless.js";
import { IconButtons } from "./IconButtons.js";
import { cssRulesFor, effectiveStyles } from "../../test-utils/css.js";

describe("ButtonTextBorderless", () => {
  it.each([
    ["primary", "#00529C"],
    ["secondary", "#ED6E12"],
  ] as const)("colors the %s text and fills the background on hover with white text", (colorType, hex) => {
    render(<ButtonTextBorderless colorType={colorType}>Lihat</ButtonTextBorderless>);
    const button = screen.getByRole("button");
    expect(button).toHaveStyle({ color: hex, textTransform: "none", borderRadius: "7px" });
    expect(effectiveStyles(button, ":hover")).toMatchObject({ "background-color": hex, color: "#FFFFFF" });
  });

  it.each([
    ["default", "#BDBDBD"],
    ["danger", "#D64748"],
  ] as const)("keeps MUI's text color for %s and fills the hover background", (colorType, hex) => {
    render(<ButtonTextBorderless colorType={colorType}>Lihat</ButtonTextBorderless>);
    const button = screen.getByRole("button");
    // The text color stays on MUI's own value (a CSS variable), not the brand color.
    expect(effectiveStyles(button).color).not.toBe(hex);
    expect(effectiveStyles(button, ":hover")).toMatchObject({ "background-color": hex, color: "#FFFFFF" });
  });

  it("sets no colors without colorType and forwards the ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<ButtonTextBorderless ref={ref}>Lihat</ButtonTextBorderless>);
    expect(effectiveStyles(screen.getByRole("button"), ":hover")).not.toHaveProperty("background-color");
    expect(ref.current).toBe(screen.getByRole("button"));
  });
});

describe("ButtonLoading", () => {
  it("is a full-width contained button with a 7px radius", () => {
    render(<ButtonLoading>Kirim</ButtonLoading>);
    const button = screen.getByRole("button", { name: "Kirim" });
    expect(button).toHaveStyle({ width: "100%", borderRadius: "7px", textTransform: "none" });
    expect(button).toBeEnabled();
  });

  it("disables the button and shows a white indicator while loading", () => {
    render(<ButtonLoading loading>Kirim</ButtonLoading>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(cssRulesFor(button)).toMatch(/\.MuiButton-loadingIndicator\s*\{[^}]*color:\s*#FFFFFF/);
  });
});

describe("ButtonIcon", () => {
  it("is a small outlined 57 x 36 button by default", () => {
    render(<ButtonIcon aria-label="Cari">+</ButtonIcon>);
    const button = screen.getByRole("button", { name: "Cari" });
    expect(button).toHaveClass("MuiButton-outlined", "MuiButton-sizeSmall");
    expect(button).toHaveStyle({ width: "57px", height: "36px", borderRadius: "7px", padding: "10px 16px" });
  });

  it("accepts another variant", () => {
    render(<ButtonIcon variant="contained" aria-label="Cari">+</ButtonIcon>);
    expect(screen.getByRole("button")).toHaveClass("MuiButton-contained");
  });
});

describe("IconButtons", () => {
  it("is a full-width icon button with a 7px radius and bold font", () => {
    render(<IconButtons aria-label="Hapus">x</IconButtons>);
    expect(screen.getByRole("button", { name: "Hapus" })).toHaveStyle({
      width: "100%",
      borderRadius: "7px",
      fontWeight: "800",
    });
  });
});
