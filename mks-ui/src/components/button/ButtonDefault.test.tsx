import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { darken } from "@mui/material";
import { describe, expect, it, vi } from "vitest";
import { ButtonDefault } from "./ButtonDefault.js";
import { effectiveStyles } from "../../test-utils/css.js";

const BLUE = "#00529C";

describe("ButtonDefault", () => {
  it("fill: solid color, white text, darker on hover and press", () => {
    render(<ButtonDefault model="fill" color={BLUE}>Simpan</ButtonDefault>);
    const button = screen.getByRole("button");
    expect(button).toHaveStyle({ backgroundColor: BLUE, color: "#FFFFFF", width: "100%" });
    expect(effectiveStyles(button, ":hover")).toMatchObject({
      "background-color": darken(BLUE, 0.1),
      color: "#FFFFFF",
    });
    expect(effectiveStyles(button, ":active")["background-color"]).toBe(darken(BLUE, 0.1));
  });

  it("outline: white fill, colored text and 1px border, grey on hover", () => {
    render(<ButtonDefault model="outline" color={BLUE}>Batal</ButtonDefault>);
    const button = screen.getByRole("button");
    expect(button).toHaveStyle({ backgroundColor: "#FFFFFF", color: BLUE });
    expect(effectiveStyles(button).border).toBe(`1px solid ${BLUE}`);
    expect(effectiveStyles(button, ":hover")).toMatchObject({
      "background-color": darken("#FFFFFF", 0.1),
      color: darken(BLUE, 0.1),
    });
  });

  it("text: white fill and no border, barely grey on hover", () => {
    render(<ButtonDefault model="text" color={BLUE}>Lihat</ButtonDefault>);
    const button = screen.getByRole("button");
    expect(button).toHaveStyle({ backgroundColor: "#FFFFFF", color: BLUE });
    expect(effectiveStyles(button).border).not.toBe(`1px solid ${BLUE}`);
    expect(effectiveStyles(button, ":hover")["background-color"]).toBe(darken("#FFFFFF", 0.02));
  });

  it("defaults the color to the MKS primary and keeps the webapp text button padding", () => {
    render(<ButtonDefault model="fill">Simpan</ButtonDefault>);
    expect(screen.getByRole("button")).toHaveStyle({ backgroundColor: BLUE, padding: "5px 15px" });
  });

  it("uses the disabled style", () => {
    render(<ButtonDefault model="fill" disabled>Simpan</ButtonDefault>);
    expect(effectiveStyles(screen.getByRole("button"), ":disabled")).toMatchObject({
      color: "rgba(0, 0, 0, 0.26)",
      "background-color": "rgba(0, 0, 0, 0.12)",
    });
  });

  it("calls onClick, forwards the ref and lets sx override the base", async () => {
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(<ButtonDefault ref={ref} model="fill" sx={{ width: "auto" }} onClick={onClick}>Simpan</ButtonDefault>);
    const button = screen.getByRole("button");
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
    expect(ref.current).toBe(button);
    expect(button).toHaveStyle({ width: "auto" });
  });

  it("opens a popover with the content and closes it through the controls", async () => {
    render(
      <ButtonDefault
        model="outline"
        popover
        popoverContent={({ close }) => <button onClick={close}>Tutup</button>}
      >
        Buka
      </ButtonDefault>,
    );
    expect(screen.queryByText("Tutup")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Buka" }));
    await userEvent.click(await screen.findByRole("button", { name: "Tutup" }));
    expect(screen.queryByRole("button", { name: "Tutup" })).not.toBeInTheDocument();
  });

  it("shows a notice when the popover has no content", async () => {
    render(<ButtonDefault model="fill" popover>Buka</ButtonDefault>);
    await userEvent.click(screen.getByRole("button", { name: "Buka" }));
    expect(await screen.findByText("Tidak ada konten")).toBeInTheDocument();
  });

  it("does not open a popover unless asked to", async () => {
    render(<ButtonDefault model="fill" popoverContent={() => <span>Isi</span>}>Buka</ButtonDefault>);
    await userEvent.click(screen.getByRole("button", { name: "Buka" }));
    expect(screen.queryByText("Isi")).not.toBeInTheDocument();
  });
});
