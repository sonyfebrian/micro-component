import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DetailRow } from "./DetailRow.js";
import { TextLabel } from "./TextLabel.js";

describe("TextLabel", () => {
  it("is a bold 16px paragraph with 8px vertical margin", () => {
    render(<TextLabel>Nama lengkap</TextLabel>);
    const label = screen.getByText("Nama lengkap");
    expect(label.tagName).toBe("P");
    expect(label).toHaveStyle({ fontWeight: "600", fontSize: "1rem", lineHeight: "1.5rem", marginTop: "8px", marginBottom: "8px" });
  });

  it("passes className and lets sx override the base", () => {
    render(<TextLabel className="extra" sx={{ fontWeight: 400 }}>Nama</TextLabel>);
    const label = screen.getByText("Nama");
    expect(label).toHaveClass("extra");
    expect(label).toHaveStyle({ fontWeight: "400" });
  });
});

describe("DetailRow", () => {
  it("shows the label, a colon and the value on a three column grid", () => {
    render(<DetailRow label="Nama" value="Budi" />);
    expect(screen.getByText("Nama")).toBeInTheDocument();
    expect(screen.getByText(":")).toHaveStyle({ textAlign: "right" });
    expect(screen.getByText("Budi")).toHaveStyle({ fontWeight: "600" });
    expect(screen.getByText("Nama").parentElement).toHaveStyle({ display: "grid", gridTemplateColumns: "1fr auto 1fr" });
  });

  it("shows a dash for an empty value", () => {
    render(<DetailRow label="Alamat" value="" />);
    expect(screen.getByText("-")).toBeInTheDocument();
  });

  it("upper-cases the value with isCapitalize", () => {
    render(<DetailRow label="Kota" value="bandung" isCapitalize />);
    expect(screen.getByText("bandung")).toHaveStyle({ textTransform: "uppercase" });
  });
});
