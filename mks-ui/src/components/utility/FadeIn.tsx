"use client";
import { useEffect, useState } from "react";
import type { ComponentPropsWithoutRef } from "react";

/** Fades its content in over 300ms after mount. Extra props go to the wrapping `div`. */
export function FadeIn({ children, style, ...rest }: ComponentPropsWithoutRef<"div">) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div
      {...rest}
      style={{ opacity: visible ? 1 : 0, transition: "opacity 300ms ease-in", ...style }}
    >
      {children}
    </div>
  );
}
FadeIn.displayName = "FadeIn";
