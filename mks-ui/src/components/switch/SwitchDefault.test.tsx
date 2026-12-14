import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SwitchDefault } from "./SwitchDefault.js";

describe("SwitchDefault", () => {
  it("supports uncontrolled state through the MUI defaultChecked prop", () => {
    render(<SwitchDefault defaultChecked slotProps={{ input: { "aria-label": "Aktif" } }} />);
    expect(screen.getByRole("switch", { name: "Aktif" })).toBeChecked();
  });

  it("supports controlled state and MUI change callbacks", () => {
    const onChange = vi.fn();
    render(<SwitchDefault checked={false} onChange={onChange} slotProps={{ input: { "aria-label": "Aktif" } }} />);
    const input = screen.getByRole("switch", { name: "Aktif" });
    input.click();
    expect(onChange).toHaveBeenCalledOnce();
    expect(input).not.toBeChecked();
  });

  it("keeps the legacy status and isDisabled aliases", () => {
    render(<SwitchDefault status isDisabled slotProps={{ input: { "aria-label": "Status" } }} />);
    const input = screen.getByRole("switch", { name: "Status" });
    expect(input).toBeChecked();
    expect(input).toBeDisabled();
  });

  it("renders an optional label", () => {
    render(<SwitchDefault label="Aktifkan notifikasi" />);
    expect(screen.getByLabelText("Aktifkan notifikasi")).toBeInTheDocument();
  });
});
