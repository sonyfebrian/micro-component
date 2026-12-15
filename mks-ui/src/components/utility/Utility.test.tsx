import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { cssRulesFor, effectiveStyles } from "../../test-utils/css.js";
import { FadeIn } from "./FadeIn.js";
import { Line } from "./Line.js";
import { LoaderSkeleton } from "./LoaderSkeleton.js";

describe("FadeIn", () => {
  it("starts transparent, becomes opaque after mount, and passes props to the wrapper", async () => {
    render(<FadeIn data-testid="fade" className="x" style={{ margin: 4 }}>Isi</FadeIn>);
    const wrapper = screen.getByTestId("fade");
    expect(wrapper).toHaveClass("x");
    expect(wrapper).toHaveStyle({ margin: "4px", transition: "opacity 300ms ease-in" });
    await waitFor(() => expect(wrapper).toHaveStyle({ opacity: "1" }));
  });
});

describe("Line", () => {
  it("is a 2px rounded solid bar by default", () => {
    const { container } = render(<Line />);
    expect(container.firstElementChild).toHaveStyle({ height: "2px", backgroundColor: "#EDEEF0", borderRadius: "9999px", width: "100%" });
  });

  it("is a dashed line with the given color when dashed", () => {
    const { container } = render(<Line dashed color="#FF0000" />);
    const styles = effectiveStyles(container.firstElementChild as Element);
    expect(styles).toMatchObject({ height: "0", "border-top": "2px dashed #FF0000", "background-color": "transparent" });
  });
});

describe("LoaderSkeleton", () => {
  it("is a hidden-from-assistive-tech shimmering bar", () => {
    const { container } = render(<LoaderSkeleton />);
    const bar = container.firstElementChild as HTMLElement;
    expect(bar).toHaveAttribute("aria-hidden", "true");
    expect(bar).toHaveStyle({ minWidth: "134px", minHeight: "23px", opacity: "0.4" });
    expect(cssRulesFor(bar)).toMatch(/animation:[^;]*1\.5s ease-in-out infinite/);
  });
});
