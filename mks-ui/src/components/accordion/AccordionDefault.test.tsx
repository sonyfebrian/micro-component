import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AccordionDefault } from "./AccordionDefault.js";

describe("AccordionDefault", () => {
  it("renders a title and expands its content", () => {
    render(<AccordionDefault title="Informasi" defaultExpanded>Isi accordion</AccordionDefault>);
    expect(screen.getByText("Informasi")).toBeInTheDocument();
    expect(screen.getByText("Isi accordion")).toBeVisible();
  });

  it("uses the default MKS summary treatment and allows summary overrides", () => {
    render(<AccordionDefault title="Informasi" summarySx={{ backgroundColor: "#010203" }}>Isi</AccordionDefault>);
    const button = screen.getByRole("button", { name: "Informasi" });
    expect(button).toHaveStyle({ backgroundColor: "#010203", borderRadius: "8px", minHeight: "64px" });
  });

  it("accepts a custom expand icon", () => {
    render(<AccordionDefault title="Informasi" expandIcon={<span data-testid="custom-icon" />}>Isi</AccordionDefault>);
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });
});
