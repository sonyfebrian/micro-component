import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { effectiveStyles } from "../../test-utils/css.js";
import { FilterAccordion } from "./FilterAccordion.js";

const header = () => screen.getByRole("button");

describe("FilterAccordion", () => {
  it("is open by default with the blue header, search icon and content", () => {
    render(<FilterAccordion title="Filter">Isi</FilterAccordion>);
    expect(screen.getByText("Isi")).toBeVisible();
    expect(header()).toHaveStyle({ backgroundColor: "#084F8C", color: "#FFFFFF" });
    expect(screen.getByTestId("SearchIcon")).toBeInTheDocument();
    expect(screen.getByTestId("ExpandMoreIcon")).toBeInTheDocument();
  });

  it("starts collapsed with isClose and toggles on click", async () => {
    render(<FilterAccordion title="Filter" isClose>Isi</FilterAccordion>);
    expect(screen.getByText("Isi")).not.toBeVisible();
    await userEvent.click(header());
    expect(screen.getByText("Isi")).toBeVisible();
  });

  it("shows no icon with icon={null} and a custom icon when one is given", () => {
    const { rerender } = render(<FilterAccordion title="Filter" icon={null}>Isi</FilterAccordion>);
    expect(screen.queryByTestId("SearchIcon")).not.toBeInTheDocument();
    expect(screen.getByTestId("ExpandMoreIcon")).toBeInTheDocument();
    rerender(<FilterAccordion title="Filter" icon={<i data-testid="custom" />}>Isi</FilterAccordion>);
    expect(screen.getByTestId("custom")).toBeInTheDocument();
  });

  it("applies customHeader and colorText", () => {
    render(<FilterAccordion title="Filter" customHeader="#EAF5FF" colorText="#112233">Isi</FilterAccordion>);
    expect(header()).toHaveStyle({ backgroundColor: "#EAF5FF", color: "#112233" });
    expect(screen.getByText("Filter")).toHaveStyle({ fontWeight: "700" });
  });

  it("shows the secondary title and pushes the title right with align", () => {
    render(<FilterAccordion title="Filter" titleSecondary="3 aktif" align="right">Isi</FilterAccordion>);
    expect(screen.getByText("3 aktif")).toBeInTheDocument();
    const row = screen.getByText("Filter").closest("div")?.parentElement as HTMLElement;
    expect(row).toHaveStyle({ justifyContent: "flex-end" });
  });

  it("renders a non-collapsible panel when expandable is false", () => {
    render(<FilterAccordion title="Filter" expandable={false} boxShadow={false}>Isi</FilterAccordion>);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByText("Isi")).toBeVisible();
    const panel = screen.getByText("Isi").parentElement as HTMLElement;
    expect(effectiveStyles(panel)).toMatchObject({ border: "1px solid #ededed", "border-radius": "7px" });
  });
});
