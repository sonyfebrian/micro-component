import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CardNotification } from "./CardNotification.js";
import { CardWithBlueHeader } from "./CardWithBlueHeader.js";
import { CardWithHeader } from "./CardWithHeader.js";
import { CardWithHeaderFormChild } from "./CardWithHeaderFormChild.js";
import { CardWithoutHeader } from "./CardWithoutHeader.js";
import { css } from "../../test-utils/css.js";

const SHADOW = css("rgb(145 158 171 / 30%) 0px 0px 2px 0px, rgb(145 158 171 / 12%) 0px 12px 24px -4px");
const cardOf = (text: string) => screen.getByText(text).closest(".MuiCard-root") as HTMLElement;

describe("CardWithHeader", () => {
  it("shows the label, icon, end component and content with the card treatment", () => {
    render(
      <CardWithHeader label="Data" icon={<i data-testid="icon" />} endComponent={<button>Ubah</button>}>
        Isi kartu
      </CardWithHeader>,
    );
    expect(screen.getByText("Data")).toBeInTheDocument();
    expect(screen.getByTestId("icon")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ubah" })).toBeInTheDocument();
    const card = cardOf("Isi kartu");
    expect(card).toHaveStyle({ borderRadius: "7px", overflow: "visible", paddingLeft: "24px", paddingRight: "24px", paddingBottom: "32px" });
    expect(getComputedStyle(card).boxShadow).toBe(SHADOW);
    expect(screen.getByText("Isi kartu")).toHaveStyle({ fontSize: "0.875rem", lineHeight: "1.25rem" });
  });

  it("gives a colored header 12px padding and a 7px radius", () => {
    render(<CardWithHeader label="Data" colorHeader="#EAF5FF">Isi</CardWithHeader>);
    const header = screen.getByText("Data").closest(".MuiCardHeader-root") as HTMLElement;
    expect(header).toHaveStyle({ backgroundColor: "#EAF5FF", padding: "12px", borderRadius: "7px", width: "100%" });
  });

  it("keeps the header white and flat without colorHeader, and forwards the ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<CardWithHeader ref={ref} label="Data">Isi</CardWithHeader>);
    const header = screen.getByText("Data").closest(".MuiCardHeader-root") as HTMLElement;
    expect(header).toHaveStyle({ backgroundColor: "#FFFFFF", padding: "0px", color: "#084F8C" });
    expect(ref.current).toBe(cardOf("Isi"));
  });
});

describe("CardWithoutHeader", () => {
  it("uses the light blue background by default and a custom bgColor when given", () => {
    const { rerender } = render(<CardWithoutHeader>Isi</CardWithoutHeader>);
    expect(cardOf("Isi")).toHaveStyle({ backgroundColor: "#eaf3fa", height: "100%", display: "flex" });
    rerender(<CardWithoutHeader bgColor="#ffffff">Isi</CardWithoutHeader>);
    expect(cardOf("Isi")).toHaveStyle({ backgroundColor: "#ffffff" });
    expect(screen.getByText("Isi")).toHaveStyle({ width: "100%", fontSize: "0.875rem" });
  });
});

describe("CardWithHeaderFormChild", () => {
  it("is an outlined card with an h6 blue title and 20px / 5px spacing", () => {
    render(<CardWithHeaderFormChild label="Bagian" endComponent={<span>akhir</span>}>Isi</CardWithHeaderFormChild>);
    const card = cardOf("Isi");
    expect(card).toHaveClass("MuiPaper-outlined");
    expect(card).toHaveStyle({ borderRadius: "7px", margin: "20px 0px", padding: "5px 20px" });
    expect(screen.getByText("Bagian")).toHaveClass("MuiTypography-h6");
    expect(screen.getByText("akhir")).toBeInTheDocument();
  });
});

describe("CardWithBlueHeader", () => {
  it("has a blue header with white h6 text and a 20px radius", () => {
    render(<CardWithBlueHeader label="Judul" icon={<i data-testid="icon" />}>Isi</CardWithBlueHeader>);
    expect(cardOf("Isi")).toHaveStyle({ borderRadius: "20px" });
    const header = screen.getByText("Judul").closest(".MuiCardHeader-root") as HTMLElement;
    expect(header).toHaveStyle({ backgroundColor: "#084F8C", color: "#FFFFFF" });
    expect(screen.getByText("Judul")).toHaveClass("MuiTypography-h6");
  });
});

describe("CardNotification", () => {
  it("is an outlined light blue card", () => {
    render(<CardNotification>Pemberitahuan</CardNotification>);
    const card = cardOf("Pemberitahuan");
    expect(card).toHaveClass("MuiPaper-outlined");
    expect(card).toHaveStyle({ backgroundColor: "#EAF3FA", borderRadius: "7px" });
  });

  it("lets sx override the base styles", () => {
    render(<CardNotification sx={{ backgroundColor: "#010203" }}>Pemberitahuan</CardNotification>);
    expect(cardOf("Pemberitahuan")).toHaveStyle({ backgroundColor: "#010203" });
  });
});
