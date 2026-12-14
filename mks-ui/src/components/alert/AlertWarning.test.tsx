import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AlertWarning } from "./AlertWarning.js";

describe("AlertWarning", () => {
  it("renders the source warning background and title", () => {
    render(<AlertWarning title="Perhatian">Tinjau kembali data Anda.</AlertWarning>);
    expect(screen.getByRole("alert")).toHaveStyle({ backgroundColor: "#FDF2D0", borderRadius: "8px" });
    expect(screen.getByText("Perhatian")).toBeInTheDocument();
  });
});
