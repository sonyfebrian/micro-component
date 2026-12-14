import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CheckboxDefault } from "./CheckboxDefault.js";

describe("CheckboxDefault", () => {
  it("renders the MKS checkbox icons and supports controlled state", () => {
    const onChange = vi.fn();
    render(<CheckboxDefault checked={false} onChange={onChange} slotProps={{ input: { "aria-label": "Pilih data" } }} />);
    const checkbox = screen.getByRole("checkbox", { name: "Pilih data" });
    expect(checkbox).not.toBeChecked();
    checkbox.click();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("keeps custom icons supplied by the consumer", () => {
    render(<CheckboxDefault icon={<span data-testid="custom-empty" />} slotProps={{ input: { "aria-label": "Pilih data" } }} />);
    expect(screen.getByTestId("custom-empty")).toBeInTheDocument();
  });
});
