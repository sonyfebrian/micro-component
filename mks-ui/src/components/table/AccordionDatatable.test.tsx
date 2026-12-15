import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AccordionDatatable } from "./AccordionDatatable.js";
import type { DatatableColumn } from "./datatableTypes.js";

interface Row {
  id: string;
  nama: string;
}
const columns: DatatableColumn<Row>[] = [{ accessorKey: "nama", header: "Nama" }];
const data: Row[] = [
  { id: "1", nama: "Budi" },
  { id: "2", nama: "Adi" },
];

describe("AccordionDatatable", () => {
  it("shows the title in a blue header bar with the table open under it", () => {
    render(<AccordionDatatable title="Daftar orang" columns={columns} data={data} />);
    const header = screen.getByRole("button", { name: /Daftar orang/ });
    expect(header).toHaveStyle({ backgroundColor: "#084F8C", color: "#FFFFFF" });
    expect(screen.getByRole("table")).toBeVisible();
    expect(screen.getByText("Budi")).toBeVisible();
  });

  it("collapses and expands the table from the header", async () => {
    render(<AccordionDatatable title="Daftar orang" columns={columns} data={data} />);
    await userEvent.click(screen.getByRole("button", { name: /Daftar orang/ }));
    expect(screen.getByText("Budi")).not.toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: /Daftar orang/ }));
    expect(screen.getByText("Budi")).toBeVisible();
  });

  it("starts collapsed with isClose", () => {
    render(<AccordionDatatable title="Daftar orang" isClose columns={columns} data={data} />);
    expect(screen.getByText("Budi")).not.toBeVisible();
  });

  it("passes the table props through: sorting, selection and pagination", async () => {
    const onRowSelectionChange = vi.fn();
    render(
      <AccordionDatatable
        title="Daftar orang"
        columns={columns}
        data={data}
        getRowId={(row) => row.id}
        selectable
        onRowSelectionChange={onRowSelectionChange}
        pagination={{ type: "client", pageSize: 10 }}
      />,
    );
    await userEvent.click(screen.getByRole("columnheader", { name: "Nama" }));
    const names = screen.getAllByRole("row").slice(1).map((row) => row.textContent);
    expect(names[0]).toContain("Adi");
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 1" }));
    expect(onRowSelectionChange).toHaveBeenCalledWith({ "2": true });
    expect(screen.getByText("Menampilkan 2 dari 2 data")).toBeInTheDocument();
  });

  it("applies the accordion header options", () => {
    render(
      <AccordionDatatable title="Daftar" titleSecondary="2 data" customHeader="#EAF5FF" colorText="#084F8C" columns={columns} data={data} />,
    );
    expect(screen.getByRole("button", { name: /Daftar/ })).toHaveStyle({ backgroundColor: "#EAF5FF", color: "#084F8C" });
    expect(screen.getByText("2 data")).toBeInTheDocument();
  });

  it("shows the loading and empty states inside the accordion", () => {
    const { rerender } = render(<AccordionDatatable title="Daftar" columns={columns} data={data} loading />);
    expect(screen.getByRole("status", { name: "Memuat data" })).toBeInTheDocument();
    rerender(<AccordionDatatable title="Daftar" columns={columns} data={[]} />);
    expect(screen.getByText("Data Tidak Ditemukan")).toBeInTheDocument();
  });
});
