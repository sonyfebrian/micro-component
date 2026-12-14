import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AlertInfo } from "./AlertInfo.js";

describe("AlertInfo", () => {
  it("renders its title, content and default MKS treatment", () => {
    render(<AlertInfo title="Informasi">Perubahan tersimpan.</AlertInfo>);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveStyle({ backgroundColor: "#EAF5FF", borderRadius: "8px" });
    expect(screen.getByText("Informasi")).toBeInTheDocument();
    expect(screen.getByText("Perubahan tersimpan.")).toBeInTheDocument();
  });

  it("lets sx override its background", () => {
    render(<AlertInfo sx={{ backgroundColor: "#010203" }}>Isi</AlertInfo>);
    expect(screen.getByRole("alert")).toHaveStyle({ backgroundColor: "#010203" });
  });
});
