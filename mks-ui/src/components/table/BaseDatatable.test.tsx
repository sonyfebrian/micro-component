import { useState } from "react";
import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { RowSelectionState, SortingState } from "@tanstack/react-table";
import { BaseDatatable } from "./BaseDatatable.js";
import type { DatatableColumn } from "./datatableTypes.js";
import { effectiveStyles } from "../../test-utils/css.js";

interface Person {
  id: string;
  nama: string;
  kota: string;
  umur: number;
}

const people: Person[] = [
  { id: "p1", nama: "Citra", kota: "Bandung", umur: 31 },
  { id: "p2", nama: "Adi", kota: "Jakarta", umur: 45 },
  { id: "p3", nama: "Budi", kota: "Surabaya", umur: 28 },
];

const columns: DatatableColumn<Person>[] = [
  { accessorKey: "nama", header: "Nama" },
  { accessorKey: "kota", header: "Kota" },
  { accessorKey: "umur", header: "Umur", meta: { align: "right" } },
];

const getRowId = (row: Person) => row.id;

/** Texts of the first column, in display order. */
function names() {
  const body = screen.getAllByRole("rowgroup")[1] as HTMLElement;
  return within(body)
    .getAllByRole("row")
    .map((row) => within(row).getAllByRole("cell")[0]?.textContent);
}

describe("BaseDatatable basics", () => {
  it("renders the headers and one row per item", () => {
    render(<BaseDatatable aria-label="Orang" columns={columns} data={people} />);
    const table = screen.getByRole("table", { name: "Orang" });
    expect(within(table).getAllByRole("columnheader").map((cell) => cell.textContent)).toEqual(["Nama", "Kota", "Umur"]);
    expect(names()).toEqual(["Citra", "Adi", "Budi"]);
    expect(screen.getByText("Bandung")).toBeInTheDocument();
  });

  it("styles the header blue with white bold text and bordered cells", () => {
    render(<BaseDatatable columns={columns} data={people} />);
    const header = screen.getByRole("columnheader", { name: "Kota" });
    expect(header).toHaveStyle({ color: "#FFFFFF", textAlign: "center", fontSize: "13px" });
    expect(header.closest("tr")).toHaveStyle({ backgroundColor: "#00529C" });
    expect(header.querySelector("strong")).not.toBeNull();
    const cell = screen.getByText("Bandung").closest("td");
    expect(cell).toHaveStyle({ backgroundColor: "#FFFFFF" });
    expect(effectiveStyles(cell as Element).border).toBe("1px solid #E0E0E0");
  });

  it("applies header colors and border options", () => {
    render(
      <BaseDatatable columns={columns} data={people} headerBgColor="#084F8C" headerTextColor="#EAF3FA" headerBorderColor="none" />,
    );
    const header = screen.getByRole("columnheader", { name: "Kota" });
    expect(header.closest("tr")).toHaveStyle({ backgroundColor: "#084F8C" });
    expect(header).toHaveStyle({ color: "#EAF3FA" });
    expect(effectiveStyles(header)["border-left"]).toBe("none");
  });

  it("uses custom cells, alignment, widths and padding from the column definition", () => {
    const custom: DatatableColumn<Person>[] = [
      { accessorKey: "nama", header: "Nama", cell: ({ getValue }) => <b data-testid="custom">{String(getValue())}</b> },
      { accessorKey: "umur", header: () => <span>Usia</span>, meta: { align: "right", width: 120, minWidth: 80, noPadding: true } },
    ];
    render(<BaseDatatable columns={custom} data={people} />);
    expect(screen.getAllByTestId("custom").map((el) => el.textContent)).toEqual(["Citra", "Adi", "Budi"]);
    expect(screen.getByRole("columnheader", { name: "Usia" })).toHaveStyle({ width: "120px" });
    const cell = screen.getByText("31").closest("td");
    expect(cell).toHaveStyle({ textAlign: "right", padding: "0px" });
  });

  it("shows the footer row from the column footer definitions", () => {
    const withFooter: DatatableColumn<Person>[] = [
      { accessorKey: "nama", header: "Nama", footer: "Total" },
      { accessorKey: "umur", header: "Umur", footer: () => "104" },
    ];
    render(<BaseDatatable columns={withFooter} data={people} showFooter footerBgColor="#F7F7F7" />);
    expect(screen.getByText("Total")).toBeInTheDocument();
    expect(screen.getByText("104")).toBeInTheDocument();
  });

  it("hides the footer row unless asked", () => {
    const withFooter: DatatableColumn<Person>[] = [{ accessorKey: "nama", header: "Nama", footer: "Total" }];
    render(<BaseDatatable columns={withFooter} data={people} />);
    expect(screen.queryByText("Total")).not.toBeInTheDocument();
  });
});

describe("BaseDatatable states", () => {
  it("shows the default empty state with no rows", () => {
    render(<BaseDatatable columns={columns} data={[]} />);
    expect(screen.getByText("Data Tidak Ditemukan")).toBeInTheDocument();
    expect(screen.getByText("Data yang anda cari tidak ditemukan, silakan cek kembali")).toBeInTheDocument();
  });

  it("accepts an element or a function as the empty state", () => {
    const { rerender } = render(<BaseDatatable columns={columns} data={[]} emptyState={<tr><td>Kosong</td></tr>} />);
    expect(screen.getByText("Kosong")).toBeInTheDocument();
    rerender(<BaseDatatable columns={columns} data={[]} emptyState={() => <tr><td>Belum ada</td></tr>} />);
    expect(screen.getByText("Belum ada")).toBeInTheDocument();
    expect(screen.queryByText("Data Tidak Ditemukan")).not.toBeInTheDocument();
  });

  it("shows a spinner instead of rows or the empty state while loading", () => {
    render(<BaseDatatable columns={columns} data={people} loading />);
    expect(screen.getByRole("status", { name: "Memuat data" })).toBeInTheDocument();
    expect(screen.getByRole("table")).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByText("Citra")).not.toBeInTheDocument();
  });

  it("does not show the empty state while loading", () => {
    render(<BaseDatatable columns={columns} data={[]} loading />);
    expect(screen.queryByText("Data Tidak Ditemukan")).not.toBeInTheDocument();
  });
});

describe("BaseDatatable sorting", () => {
  it("sorts in the table: ascending, descending, then back to the original order", async () => {
    render(<BaseDatatable columns={columns} data={people} />);
    const header = screen.getByRole("columnheader", { name: "Nama" });
    expect(header).toHaveAttribute("aria-sort", "none");
    await userEvent.click(header);
    expect(names()).toEqual(["Adi", "Budi", "Citra"]);
    expect(header).toHaveAttribute("aria-sort", "ascending");
    await userEvent.click(header);
    expect(names()).toEqual(["Citra", "Budi", "Adi"]);
    expect(header).toHaveAttribute("aria-sort", "descending");
    await userEvent.click(header);
    expect(names()).toEqual(["Citra", "Adi", "Budi"]);
    expect(header).toHaveAttribute("aria-sort", "none");
  });

  it("sorts numbers by value, not text", async () => {
    render(<BaseDatatable columns={columns} data={people} />);
    await userEvent.click(screen.getByRole("columnheader", { name: "Umur" }));
    expect(names()).toEqual(["Budi", "Citra", "Adi"]);
  });

  it("sorts with the keyboard", async () => {
    render(<BaseDatatable columns={columns} data={people} />);
    screen.getByRole("columnheader", { name: "Nama" }).focus();
    await userEvent.keyboard("{Enter}");
    expect(names()).toEqual(["Adi", "Budi", "Citra"]);
  });

  it("sorts one column at a time", async () => {
    render(<BaseDatatable columns={columns} data={people} />);
    await userEvent.click(screen.getByRole("columnheader", { name: "Nama" }));
    await userEvent.click(screen.getByRole("columnheader", { name: "Kota" }));
    expect(screen.getByRole("columnheader", { name: "Nama" })).toHaveAttribute("aria-sort", "none");
    expect(names()).toEqual(["Citra", "Adi", "Budi"]);
  });

  it("does not make a column sortable when enableSorting is false or it has no accessor", async () => {
    const mixed: DatatableColumn<Person>[] = [
      { accessorKey: "nama", header: "Nama", enableSorting: false },
      { id: "aksi", header: "Aksi", cell: () => "Ubah" },
    ];
    render(<BaseDatatable columns={mixed} data={people} />);
    expect(screen.getByRole("columnheader", { name: "Nama" })).not.toHaveAttribute("aria-sort");
    expect(screen.getByRole("columnheader", { name: "Aksi" })).not.toHaveAttribute("aria-sort");
    await userEvent.click(screen.getByRole("columnheader", { name: "Nama" }));
    expect(names()).toEqual(["Citra", "Adi", "Budi"]);
  });

  it("in server mode reports the change and leaves the order to the parent", async () => {
    const onSortingChange = vi.fn();
    render(<BaseDatatable columns={columns} data={people} sortingMode="server" sorting={[]} onSortingChange={onSortingChange} />);
    await userEvent.click(screen.getByRole("columnheader", { name: "Nama" }));
    expect(onSortingChange).toHaveBeenCalledOnce();
    const updater = onSortingChange.mock.calls[0]?.[0] as SortingState | ((old: SortingState) => SortingState);
    expect(typeof updater === "function" ? updater([]) : updater).toEqual([{ id: "nama", desc: false }]);
    expect(names()).toEqual(["Citra", "Adi", "Budi"]);
  });

  it("shows the sort direction of a controlled sorting prop", () => {
    render(<BaseDatatable columns={columns} data={people} sortingMode="server" sorting={[{ id: "kota", desc: true }]} />);
    expect(screen.getByRole("columnheader", { name: "Kota" })).toHaveAttribute("aria-sort", "descending");
    expect(screen.getByRole("columnheader", { name: "Nama" })).toHaveAttribute("aria-sort", "none");
  });
});

describe("BaseDatatable sticky layout", () => {
  it("keeps the header in view when stickyHeader is set", () => {
    render(<BaseDatatable columns={columns} data={people} stickyHeader maxHeight={200} />);
    const header = screen.getByRole("columnheader", { name: "Nama" });
    expect(header).toHaveStyle({ position: "sticky", top: "0px", zIndex: "2" });
    expect(screen.getByRole("table").parentElement).toHaveStyle({ maxHeight: "200px" });
  });

  it("does not stick the header by default", () => {
    render(<BaseDatatable columns={columns} data={people} />);
    expect(screen.getByRole("columnheader", { name: "Nama" })).toHaveStyle({ position: "relative" });
  });

  it("freezes columns on the left and the right with offsets and a shadow", () => {
    const frozen: DatatableColumn<Person>[] = [
      { accessorKey: "nama", header: "Nama", meta: { sticky: "left" } },
      { accessorKey: "kota", header: "Kota" },
      { accessorKey: "umur", header: "Umur", meta: { sticky: "right", rightOffset: 24, shadow: true } },
    ];
    render(<BaseDatatable columns={frozen} data={people} />);
    const left = screen.getByText("Citra").closest("td") as HTMLElement;
    const right = screen.getByText("31").closest("td") as HTMLElement;
    expect(left).toHaveStyle({ position: "sticky", left: "0px", zIndex: "2" });
    expect(right).toHaveStyle({ position: "sticky", right: "24px" });
    expect(effectiveStyles(right, "::before")["box-shadow"]).toBe("-2px 0 5px 1px rgba(0,0,0,0.15)");
    expect(screen.getByRole("columnheader", { name: "Nama" })).toHaveStyle({ position: "sticky", left: "0px", zIndex: "3", backgroundColor: "#00529C" });
    expect(screen.getByRole("columnheader", { name: "Kota" })).not.toHaveStyle({ position: "sticky" });
  });
});

describe("BaseDatatable grouped headers", () => {
  const grouped: DatatableColumn<Person>[] = [
    { accessorKey: "nama", header: "Nama" },
    {
      id: "alamat",
      header: "Alamat",
      columns: [
        { accessorKey: "kota", header: "Kota" },
        { id: "detail", header: "Detail", columns: [{ accessorKey: "umur", header: "Umur" }] },
      ],
    },
  ];

  it("spans a group over its columns and merges ungrouped columns down the rows", () => {
    render(<BaseDatatable columns={grouped} data={people} />);
    const table = screen.getByRole("table");
    const headerRows = within(table).getAllByRole("row").slice(0, 3);
    expect(headerRows).toHaveLength(3);
    const nama = screen.getByRole("columnheader", { name: "Nama" });
    expect(nama).toHaveAttribute("rowspan", "3");
    expect(within(headerRows[0] as HTMLElement).getAllByRole("columnheader").map((cell) => cell.textContent)).toEqual(["Nama", "Alamat"]);
    expect(screen.getByRole("columnheader", { name: "Alamat" })).toHaveAttribute("colspan", "2");
    expect(screen.getByRole("columnheader", { name: "Kota" })).toHaveAttribute("rowspan", "2");
    expect(screen.getByRole("columnheader", { name: "Detail" })).toHaveAttribute("colspan", "1");
    expect(screen.getAllByRole("columnheader").filter((cell) => cell.textContent === "Nama")).toHaveLength(1);
  });

  it("keeps the body cells aligned under the leaf columns", () => {
    render(<BaseDatatable columns={grouped} data={people} />);
    const firstRow = screen.getByText("Citra").closest("tr") as HTMLElement;
    expect(within(firstRow).getAllByRole("cell").map((cell) => cell.textContent)).toEqual(["Citra", "Bandung", "31"]);
  });

  it("sorts a leaf column inside a group", async () => {
    render(<BaseDatatable columns={grouped} data={people} />);
    await userEvent.click(screen.getByRole("columnheader", { name: "Kota" }));
    expect(names()).toEqual(["Citra", "Adi", "Budi"].sort((a, b) => ["Bandung", "Jakarta", "Surabaya"].indexOf(people.find((p) => p.nama === a)?.kota ?? "") - ["Bandung", "Jakarta", "Surabaya"].indexOf(people.find((p) => p.nama === b)?.kota ?? "")));
    expect(screen.getByRole("columnheader", { name: "Alamat" })).not.toHaveAttribute("aria-sort");
  });
});

describe("BaseDatatable selection", () => {
  it("adds a checkbox column and selects rows without a controlled prop", async () => {
    render(<BaseDatatable columns={columns} data={people} getRowId={getRowId} selectable />);
    const all = screen.getByRole("checkbox", { name: "Pilih semua baris" });
    expect(all).not.toBeChecked();
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 1" }));
    expect(screen.getByRole("checkbox", { name: "Pilih baris 1" })).toBeChecked();
    expect(all).toHaveProperty("indeterminate", true);
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 2" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 3" }));
    expect(all).toBeChecked();
  });

  it("selects and clears every row of the page with the header checkbox", async () => {
    render(<BaseDatatable columns={columns} data={people} getRowId={getRowId} selectable />);
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih semua baris" }));
    expect(screen.getAllByRole("checkbox", { name: /^Pilih baris/ }).every((box) => (box as HTMLInputElement).checked)).toBe(true);
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih semua baris" }));
    expect(screen.getAllByRole("checkbox", { name: /^Pilih baris/ }).some((box) => (box as HTMLInputElement).checked)).toBe(false);
  });

  it("reports the selection by row id", async () => {
    const onRowSelectionChange = vi.fn();
    render(<BaseDatatable columns={columns} data={people} getRowId={getRowId} selectable onRowSelectionChange={onRowSelectionChange} />);
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 2" }));
    expect(onRowSelectionChange).toHaveBeenCalledWith({ p2: true });
  });

  it("follows a controlled selection", async () => {
    function Controlled() {
      const [selection, setSelection] = useState<RowSelectionState>({ p3: true });
      return (
        <>
          <BaseDatatable columns={columns} data={people} getRowId={getRowId} selectable rowSelection={selection} onRowSelectionChange={setSelection} />
          <output data-testid="ids">{Object.keys(selection).join(",")}</output>
        </>
      );
    }
    render(<Controlled />);
    expect(screen.getByRole("checkbox", { name: "Pilih baris 3" })).toBeChecked();
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 1" }));
    expect(screen.getByTestId("ids")).toHaveTextContent("p3,p1");
  });

  it("highlights selected rows and keeps the checkbox column out of the sort", async () => {
    render(<BaseDatatable columns={columns} data={people} getRowId={getRowId} selectable />);
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 1" }));
    const row = screen.getByText("Citra").closest("tr") as HTMLElement;
    expect(effectiveStyles(row, ">td")["background-color"]).toBe("#F2F8FD");
    expect(screen.getAllByRole("columnheader")[0]).not.toHaveAttribute("aria-sort");
  });

  it("numbers the row checkboxes by position on screen, also after sorting", async () => {
    render(<BaseDatatable columns={columns} data={people} getRowId={getRowId} selectable />);
    await userEvent.click(screen.getByRole("columnheader", { name: "Nama" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 1" }));
    const row = screen.getByRole("checkbox", { name: "Pilih baris 1" }).closest("tr") as HTMLElement;
    expect(within(row).getByText("Adi")).toBeInTheDocument();
  });

  it("has no checkbox column unless selectable", () => {
    render(<BaseDatatable columns={columns} data={people} />);
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });
});

describe("BaseDatatable row click", () => {
  it("calls onRowClick with the row data and id", async () => {
    const onRowClick = vi.fn();
    render(<BaseDatatable columns={columns} data={people} getRowId={getRowId} onRowClick={onRowClick} />);
    await userEvent.click(screen.getByText("Adi"));
    expect(onRowClick).toHaveBeenCalledWith(people[1], "p2");
  });

  it("does not turn rows into buttons without onRowClick", () => {
    render(<BaseDatatable columns={columns} data={people} />);
    const row = screen.getByText("Adi").closest("tr") as HTMLElement;
    expect(row).not.toHaveAttribute("tabindex");
    expect(row).not.toHaveStyle({ cursor: "pointer" });
  });

  it("ignores clicks that start on a button or checkbox inside the row", async () => {
    const onRowClick = vi.fn();
    const onEdit = vi.fn();
    const withAction: DatatableColumn<Person>[] = [
      ...columns,
      { id: "aksi", header: "Aksi", cell: () => <button onClick={onEdit}>Ubah</button> },
    ];
    render(<BaseDatatable columns={withAction} data={people} getRowId={getRowId} selectable onRowClick={onRowClick} />);
    await userEvent.click(screen.getAllByRole("button", { name: "Ubah" })[0] as HTMLElement);
    await userEvent.click(screen.getByRole("checkbox", { name: "Pilih baris 1" }));
    expect(onEdit).toHaveBeenCalledOnce();
    expect(onRowClick).not.toHaveBeenCalled();
  });

  it("marks the active row and highlights it", () => {
    render(<BaseDatatable columns={columns} data={people} getRowId={getRowId} onRowClick={() => undefined} activeRowId="p3" />);
    const active = screen.getByText("Budi").closest("tr") as HTMLElement;
    expect(active).toHaveAttribute("aria-current", "true");
    expect(effectiveStyles(active, ">td")["background-color"]).toBe("#EAF3FA");
    expect(screen.getByText("Adi").closest("tr")).not.toHaveAttribute("aria-current");
  });

  it("activates a row with Enter and Space", async () => {
    const onRowClick = vi.fn();
    render(<BaseDatatable columns={columns} data={people} getRowId={getRowId} onRowClick={onRowClick} />);
    (screen.getByText("Citra").closest("tr") as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onRowClick).toHaveBeenCalledTimes(2);
    expect(onRowClick).toHaveBeenLastCalledWith(people[0], "p1");
  });
});

const many: Person[] = Array.from({ length: 25 }, (_, index) => ({
  id: `r${index + 1}`,
  nama: `Orang ${String(index + 1).padStart(2, "0")}`,
  kota: "Bandung",
  umur: 20 + index,
}));

describe("BaseDatatable client pagination", () => {
  it("shows one page at a time and moves between pages", async () => {
    render(<BaseDatatable columns={columns} data={many} pagination={{ type: "client", pageSize: 10 }} />);
    expect(names()).toHaveLength(10);
    expect(screen.getByText("Menampilkan 10 dari 25 data")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Halaman Sebelumnya" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Halaman Berikutnya" }));
    expect(names()[0]).toBe("Orang 11");
    await userEvent.click(screen.getByRole("button", { name: "Halaman Berikutnya" }));
    expect(names()).toHaveLength(5);
    expect(screen.getByText("Menampilkan 5 dari 25 data")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Halaman Berikutnya" })).toBeDisabled();
  });

  it("changes the page size and returns to the first page", async () => {
    render(<BaseDatatable columns={columns} data={many} pagination={{ type: "client", pageSizeOptions: [10, 20] }} />);
    await userEvent.click(screen.getByRole("button", { name: "Halaman Berikutnya" }));
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(await screen.findByRole("option", { name: "20" }));
    expect(names()).toHaveLength(20);
    expect(names()[0]).toBe("Orang 01");
  });

  it("sorts the whole data set before paging", async () => {
    render(<BaseDatatable columns={columns} data={many} pagination={{ type: "client", pageSize: 10 }} />);
    const header = screen.getByRole("columnheader", { name: "Nama" });
    await userEvent.click(header);
    await userEvent.click(header);
    expect(names()[0]).toBe("Orang 25");
  });

  it("labels the page size selector in Indonesian", () => {
    render(<BaseDatatable columns={columns} data={many} pagination={{ type: "client" }} />);
    expect(screen.getByText("Data per Halaman")).toBeInTheDocument();
  });
});

describe("BaseDatatable server pagination", () => {
  it("shows the page it is given and reports page changes", async () => {
    const onPageChange = vi.fn();
    render(
      <BaseDatatable
        columns={columns}
        data={people}
        pagination={{ type: "server", page: 1, pageSize: 3, totalCount: 9, onPageChange }}
      />,
    );
    expect(screen.getByText("Menampilkan 3 dari 9 data")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Halaman Berikutnya" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    await userEvent.click(screen.getByRole("button", { name: "Halaman Sebelumnya" }));
    expect(onPageChange).toHaveBeenLastCalledWith(0);
  });

  it("disables next on the last page", () => {
    render(<BaseDatatable columns={columns} data={people} pagination={{ type: "server", page: 2, pageSize: 3, totalCount: 9, onPageChange: vi.fn() }} />);
    expect(screen.getByRole("button", { name: "Halaman Berikutnya" })).toBeDisabled();
  });

  it("reports page size changes and hides the selector without a handler", async () => {
    const onPageSizeChange = vi.fn();
    const { rerender } = render(
      <BaseDatatable
        columns={columns}
        data={people}
        pagination={{ type: "server", page: 0, pageSize: 10, totalCount: 30, onPageChange: vi.fn(), onPageSizeChange, pageSizeOptions: [10, 20] }}
      />,
    );
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(await screen.findByRole("option", { name: "20" }));
    expect(onPageSizeChange).toHaveBeenCalledWith(20);
    rerender(<BaseDatatable columns={columns} data={people} pagination={{ type: "server", page: 0, pageSize: 10, totalCount: 30, onPageChange: vi.fn() }} />);
    expect(screen.queryByRole("combobox")).not.toBeInTheDocument();
  });

  it("numbered: shows page numbers and reports the chosen page, zero-based", async () => {
    const onPageChange = vi.fn();
    render(
      <BaseDatatable
        columns={columns}
        data={people}
        pagination={{ type: "server", variant: "numbered", page: 0, pageSize: 3, totalCount: 12, onPageChange }}
      />,
    );
    expect(screen.getByRole("button", { name: "page 1" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(screen.getByRole("button", { name: "Go to page 3" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(screen.queryByRole("button", { name: "Halaman Berikutnya" })).not.toBeInTheDocument();
  });

  it("without a total: shows only what is on the page and keeps next enabled while pages are full", async () => {
    const onPageChange = vi.fn();
    render(<BaseDatatable columns={columns} data={people} pagination={{ type: "server", page: 0, pageSize: 3, onPageChange }} />);
    expect(screen.getByText("Menampilkan 3 data")).toBeInTheDocument();
    const next = screen.getByRole("button", { name: "Halaman Berikutnya" });
    expect(next).toBeEnabled();
    await userEvent.click(next);
    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it("without a total: disables next when the page is not full or hasNextPage is false", () => {
    const { rerender } = render(<BaseDatatable columns={columns} data={people.slice(0, 2)} pagination={{ type: "server", page: 1, pageSize: 3, onPageChange: vi.fn() }} />);
    expect(screen.getByRole("button", { name: "Halaman Berikutnya" })).toBeDisabled();
    rerender(<BaseDatatable columns={columns} data={people} pagination={{ type: "server", page: 1, pageSize: 3, hasNextPage: false, onPageChange: vi.fn() }} />);
    expect(screen.getByRole("button", { name: "Halaman Berikutnya" })).toBeDisabled();
    rerender(<BaseDatatable columns={columns} data={people.slice(0, 2)} pagination={{ type: "server", page: 1, pageSize: 3, hasNextPage: true, onPageChange: vi.fn() }} />);
    expect(screen.getByRole("button", { name: "Halaman Berikutnya" })).toBeEnabled();
  });

  it("renders no footer without the pagination prop", () => {
    render(<BaseDatatable columns={columns} data={people} />);
    expect(screen.queryByText(/Menampilkan/)).not.toBeInTheDocument();
  });
});

describe("BaseDatatable borders and corners", () => {
  it("keeps a bottom border on the last row", () => {
    render(<BaseDatatable columns={columns} data={people} />);
    const last = screen.getByText("Budi").closest("td") as HTMLElement;
    expect(effectiveStyles(last).border).toBe("1px solid #E0E0E0");
    const row = last.closest("tr") as HTMLElement;
    expect(effectiveStyles(row, ":last-child td")["border-bottom"]).toBe("1px solid #E0E0E0");
  });

  it("rounds only the top corners of the first header row", () => {
    render(
      <BaseDatatable
        columns={[{ accessorKey: "nama", header: "Nama" }, { id: "g", header: "G", columns: [{ accessorKey: "kota", header: "Kota" }] }]}
        data={people}
      />,
    );
    const head = screen.getAllByRole("rowgroup")[0] as HTMLElement;
    expect(effectiveStyles(head, " tr:first-of-type th:first-of-type")["border-top-left-radius"]).toBe("10px");
    expect(effectiveStyles(head, " th:first-of-type")).not.toHaveProperty("border-top-left-radius");
  });
});
