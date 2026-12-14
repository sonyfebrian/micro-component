import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { css } from "../../test-utils/css.js";
import { CardDefault } from "./CardDefault.js";

describe("CardDefault", () => {
  it("renders children with the default MKS card treatment", () => {
    render(<CardDefault>Ringkasan</CardDefault>);
    const body = screen.getByText("Ringkasan");
    expect(body).toHaveStyle({ fontSize: "0.875rem", lineHeight: "1.25rem" });
    const card = body.parentElement as HTMLElement;
    expect(card).toHaveStyle({ borderRadius: "7px", overflow: "visible" });
    expect(getComputedStyle(card).boxShadow).toBe(
      css("rgb(145 158 171 / 30%) 0px 0px 2px 0px, rgb(145 158 171 / 12%) 0px 12px 24px -4px"),
    );
  });

  it("lets sx override the base styles and forwards the ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<CardDefault ref={ref} sx={{ borderRadius: "12px" }}>Ringkasan</CardDefault>);
    expect(ref.current).toBe(screen.getByText("Ringkasan").parentElement);
    expect(ref.current).toHaveStyle({ borderRadius: "12px" });
  });
});
