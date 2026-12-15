import { Box, Typography } from "@mui/material";
import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import type { RowSelectionState, SortingState } from "@tanstack/react-table";
import { ButtonTextBorderless } from "../button/ButtonTextBorderless.js";
import { BaseDatatable } from "./BaseDatatable.js";
import type { DatatableColumn } from "./datatableTypes.js";
import {
  basicColumns,
  customColumns,
  formatRupiah,
  getSampleRowId,
  sampleRows,
} from "../../stories/datatable-sample.js";
import type { SampleRow } from "../../stories/datatable-sample.js";

const rows = sampleRows(6);

const meta = {
  title: "Components/Table/BaseDatatable",
  component: BaseDatatable<SampleRow>,
  args: { columns: basicColumns, data: rows, getRowId: getSampleRowId, "aria-label": "Daftar contoh" },
  argTypes: {
    columns: { control: false, description: "Column definitions: TanStack `ColumnDef` with layout options in `meta`.", table: { type: { summary: "DatatableColumn<TData>[]" } } },
    data: { control: false, description: "Rows to show. With server pagination, only the current page.", table: { type: { summary: "TData[]" } } },
    getRowId: { control: false, description: "Stable id of a row. Needed for selection and the active row when rows can reorder or reload." },
    stickyHeader: { control: "boolean", description: "Keeps the header visible while the body scrolls. Set `maxHeight` too." },
    maxHeight: { control: "number", description: "Height in px at which the table starts scrolling." },
    headerBgColor: { control: "color", description: "Header background.", table: { defaultValue: { summary: "#00529C" } } },
    headerTextColor: { control: "color", description: "Header text color.", table: { defaultValue: { summary: "#FFFFFF" } } },
    headerBorderColor: { control: "color", description: "Color of the lines between header cells. `none` or `transparent` removes them." },
    loading: { control: "boolean", description: "Shows a spinner instead of the rows." },
    emptyState: { control: false, description: "Shown when there are no rows. Defaults to an illustration with \"Data Tidak Ditemukan\"." },
    sortingMode: { control: "inline-radio", options: ["client", "server"], description: "`client` sorts `data` in the table. `server` leaves the order to the parent.", table: { defaultValue: { summary: "client" } } },
    sorting: { control: false, description: "Controlled sort state. Needed with `sortingMode=\"server\"`.", table: { type: { summary: "SortingState" } } },
    onSortingChange: { control: false, description: "Called with the new sort state." },
    selectable: { control: "boolean", description: "Adds a checkbox column." },
    rowSelection: { control: false, description: "Controlled selection: a map of row id to `true`.", table: { type: { summary: "RowSelectionState" } } },
    onRowSelectionChange: { control: false, description: "Called with the new selection." },
    onRowClick: { control: false, description: "Makes rows clickable. Called with the row data and its id." },
    activeRowId: { control: "text", description: "Id of the row to highlight." },
    pagination: { control: false, description: "Adds the footer bar. `{ type: \"client\" }` pages `data` itself; `{ type: \"server\" }` shows the page it is given.", table: { type: { summary: "DatatablePagination" } } },
    showFooter: { control: "boolean", description: "Shows a footer row built from the columns' `footer` definitions." },
    footerBgColor: { control: "color", description: "Background of the footer row.", table: { defaultValue: { summary: "#FFFFFF" } } },
    sx: { control: false, description: "MUI `sx` for the outer element." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "min(960px, calc(100vw - 112px))" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Data table built on MUI and TanStack Table v8: sorting, row selection, sticky header and columns, grouped " +
          "headers, row click, loading and empty states, and a pagination bar. It is the table of the main app " +
          "(`DataTable` and `DataTableWithPagination`) with the features that were missing added.",
      },
    },
    mks: {
      heading: "Table: BaseDatatable",
      imports: ["BaseDatatable"],
      sections: [
        {
          title: "Columns",
          markdown: [
            "Columns are TanStack `ColumnDef`s, so `accessorKey` or `accessorFn` pick the data, `header` and `cell` render it,",
            "and `columns` groups columns under one header. Layout options go in `meta`:",
            "",
            "| `meta` | Effect |",
            "|---|---|",
            "| `align` | `left`, `center` or `right` for the cells (headers are always centered) |",
            "| `width`, `minWidth`, `maxWidth` | Column size |",
            "| `sticky` | `left` or `right`: freezes the column while the table scrolls sideways |",
            "| `leftOffset`, `rightOffset` | Distance in px from that edge, to freeze several columns |",
            "| `shadow` | Shadow on the inner edge of a column frozen on the right |",
            "| `noPadding` | Removes the cell padding |",
            "",
            "Type the array as `DatatableColumn<Row>[]`. A column with no accessor, such as an action column, needs an `id`.",
          ].join("\n"),
        },
        {
          title: "Sorting",
          markdown: [
            "Every column with an accessor sorts on a click or Enter: ascending, descending, then back to the data order. One column",
            "sorts at a time. Turn it off per column with `enableSorting: false`.",
            "",
            "- `sortingMode=\"client\"` (default): the table sorts `data`, before paging.",
            "- `sortingMode=\"server\"`: the table only reports the change through `onSortingChange`. Keep the state in the parent,",
            "  pass it back as `sorting`, and send already sorted `data`.",
          ].join("\n"),
        },
        {
          title: "Pagination",
          markdown: [
            "`pagination` adds the footer bar: \"Menampilkan x dari y data\" and the page controls. Pages start at 0.",
            "",
            "| `pagination` | Who slices the data |",
            "|---|---|",
            "| `{ type: \"client\" }` | The table. Pass every row in `data`. |",
            "| `{ type: \"server\", page, pageSize, totalCount, onPageChange }` | The parent. `data` is one page. |",
            "| `{ type: \"server\", variant: \"numbered\", ... }` | Same, with page numbers instead of arrows. Needs `totalCount`. |",
            "| `{ type: \"server\" }` without `totalCount` | Same, for a server that cannot count. Next stays enabled while a page is full; set `hasNextPage` to say otherwise. |",
            "",
            "Add `onPageSizeChange` to show the page size selector.",
          ].join("\n"),
        },
        {
          title: "Selection and row click",
          markdown: [
            "`selectable` adds a checkbox column whose header selects the rows of the current page. Pass `getRowId` so the selection",
            "survives sorting and reloading, and `rowSelection` with `onRowSelectionChange` to control it.",
            "",
            "`onRowClick(row, rowId)` makes rows clickable with the mouse and the keyboard. Clicks that start on a button, link or",
            "checkbox inside the row are ignored. `activeRowId` highlights one row.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`DataTable`, `TableFooter` and `DataTableWithPagination` become one component. The webapp wraps its columns in a",
            "version 7 shaped adapter; this component takes TanStack v8 columns directly. Needs `@tanstack/react-table` 8 as a peer dependency.",
            "",
            "| mks_webapp | @mks-ui/core |",
            "|---|---|",
            "| `Header`, `accessor`, `Cell` | `header`, `accessorKey` or `accessorFn`, `cell` |",
            "| `column.sticky`, `rightOffset`, `shadow`, `align`, `width` | the same names, inside `meta` |",
            "| `isLoading` or `isFetching` | `loading` |",
            "| `EmptyComponent` | `emptyState` |",
            "| `isStickyHeader` | `stickyHeader` |",
            "| `columnSorted`, `onHeaderClick`, `column.sortDirection` | `sorting`, `onSortingChange` |",
            "| `filterData.pagination.page` (starts at 1) and `limit` | `pagination.page` (starts at 0) and `pageSize` |",
            "| `thisPage`, `perPage` | not needed |",
            "",
            "Not ported yet: sub-rows (`renderRowSubComponent`), divider rows, the watermark, and footers with sort icons.",
            "The empty state shows the same illustration, inlined, so the package ships no image files.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof BaseDatatable<SampleRow>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  parameters: { docs: { description: { story: "Headers and rows from a list of columns. Click a header to sort." } } },
};

export const KolomCustomCell: Story = {
  name: "Kolom & Custom Cell",
  args: { columns: customColumns },
  parameters: {
    docs: {
      description: {
        story: "`cell` renders anything: a chip, formatted currency, a button. `meta.align` aligns the cells and `meta.minWidth` sizes the column.",
      },
    },
  },
};

export const SortingClientSide: Story = {
  name: "Sorting — Client-side",
  args: { columns: customColumns },
  parameters: { docs: { description: { story: "The table sorts `data` itself. Click Kota, then click again for descending." } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByRole("columnheader", { name: "Kota" });
    await userEvent.click(header);
    await expect(header).toHaveAttribute("aria-sort", "ascending");
    const body = canvas.getAllByRole("rowgroup")[1] as HTMLElement;
    const cities = within(body).getAllByRole("row").map((row) => within(row).getAllByRole("cell")[1]?.textContent);
    await expect(cities).toEqual([...cities].sort((a, b) => (a ?? "").localeCompare(b ?? "")));
    await userEvent.click(header);
    await expect(header).toHaveAttribute("aria-sort", "descending");
  },
};

function ServerSortingTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const all = useMemo(() => sampleRows(6), []);
  // A real server would do this; here it stands in for one.
  const data = useMemo(() => {
    const [sort] = sorting;
    if (!sort) return all;
    const key = sort.id as keyof SampleRow;
    const sorted = [...all].sort((a, b) => String(a[key]).localeCompare(String(b[key]), "id", { numeric: true }));
    return sort.desc ? sorted.reverse() : sorted;
  }, [all, sorting]);
  const [sort] = sorting;
  return (
    <>
      <BaseDatatable columns={customColumns} data={data} getRowId={getSampleRowId} sortingMode="server" sorting={sorting} onSortingChange={setSorting} />
      <Typography variant="body2" sx={{ mt: 1, fontFamily: "monospace" }}>
        {sort ? `GET /data?sort=${sort.id}&order=${sort.desc ? "desc" : "asc"}` : "GET /data"}
      </Typography>
    </>
  );
}

export const SortingServerSide: Story = {
  name: "Sorting — Server-side",
  render: () => <ServerSortingTable />,
  parameters: { docs: { description: { story: "`sortingMode=\"server\"`: the table reports the sort and the parent returns sorted data. The line under the table is the request it would send." } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("columnheader", { name: "Nama" }));
    await expect(canvas.getByText("GET /data?sort=nama&order=asc")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("columnheader", { name: "Nama" }));
    await expect(canvas.getByText("GET /data?sort=nama&order=desc")).toBeInTheDocument();
  },
};

const wideColumns: DatatableColumn<SampleRow>[] = [
  { accessorKey: "nama", header: "Nama", meta: { sticky: "left", minWidth: 180 } },
  { accessorKey: "kota", header: "Kota", meta: { minWidth: 160 } },
  { accessorKey: "status", header: "Status", meta: { minWidth: 160 } },
  { accessorKey: "tanggal", header: "Tanggal", meta: { minWidth: 160 } },
  { accessorKey: "jumlah", header: "Jumlah", meta: { minWidth: 180, align: "right" }, cell: ({ getValue }) => formatRupiah(Number(getValue())) },
  { accessorKey: "id", header: "Kode", meta: { minWidth: 160 } },
  { id: "aksi", header: "Aksi", enableSorting: false, meta: { sticky: "right", shadow: true, align: "center", minWidth: 120 }, cell: () => <ButtonTextBorderless colorType="primary">Ubah</ButtonTextBorderless> },
];

export const StickyHeaderFreezeColumn: Story = {
  name: "Sticky Header & Freeze Column",
  args: { columns: wideColumns, data: sampleRows(20), stickyHeader: true, maxHeight: 280 },
  decorators: [
    (Story) => (
      <div style={{ width: 640 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: "`stickyHeader` with `maxHeight` keeps the header in view. `meta.sticky` freezes Nama on the left and Aksi on the right (with `shadow`). Scroll the table both ways.",
      },
    },
  },
};

const groupedColumns: DatatableColumn<SampleRow>[] = [
  { accessorKey: "nama", header: "Nama" },
  {
    id: "lokasi",
    header: "Lokasi dan waktu",
    columns: [
      { accessorKey: "kota", header: "Kota" },
      { accessorKey: "tanggal", header: "Tanggal" },
    ],
  },
  {
    id: "transaksi",
    header: "Transaksi",
    columns: [
      { accessorKey: "status", header: "Status" },
      { accessorKey: "jumlah", header: "Jumlah", meta: { align: "right" }, cell: ({ getValue }) => formatRupiah(Number(getValue())) },
    ],
  },
];

export const GroupedHeader: Story = {
  name: "Grouped Header",
  args: { columns: groupedColumns },
  parameters: { docs: { description: { story: "A column with `columns` becomes a header spanning its children. Columns outside any group span all header rows." } } },
};

function SelectionTable() {
  const [selection, setSelection] = useState<RowSelectionState>({});
  const ids = Object.keys(selection).filter((id) => selection[id]);
  return (
    <>
      <BaseDatatable columns={basicColumns} data={rows} getRowId={getSampleRowId} selectable rowSelection={selection} onRowSelectionChange={setSelection} />
      <Typography variant="body2" sx={{ mt: 1 }} data-testid="selected">
        Dipilih: {ids.length > 0 ? ids.join(", ") : "tidak ada"}
      </Typography>
    </>
  );
}

export const Selection: Story = {
  render: () => <SelectionTable />,
  parameters: { docs: { description: { story: "`selectable` adds a checkbox column. The header checkbox selects every row of the page. The selection is kept by row id." } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("checkbox", { name: "Pilih baris 2" }));
    await expect(canvas.getByTestId("selected")).toHaveTextContent("row-2");
    await userEvent.click(canvas.getByRole("checkbox", { name: "Pilih semua baris" }));
    await waitFor(() => expect(canvas.getByTestId("selected")).toHaveTextContent("row-6"));
    await userEvent.click(canvas.getByRole("checkbox", { name: "Pilih semua baris" }));
    await expect(canvas.getByTestId("selected")).toHaveTextContent("tidak ada");
  },
};

function RowClickTable() {
  const [activeId, setActiveId] = useState<string | undefined>("row-2");
  return (
    <>
      <BaseDatatable columns={basicColumns} data={rows} getRowId={getSampleRowId} activeRowId={activeId} onRowClick={(_row, id) => setActiveId(id)} />
      <Typography variant="body2" sx={{ mt: 1 }} data-testid="active">
        Baris aktif: {activeId ?? "tidak ada"}
      </Typography>
    </>
  );
}

export const RowClickActiveRow: Story = {
  name: "Row Click & Active Row",
  render: () => <RowClickTable />,
  parameters: { docs: { description: { story: "`onRowClick` makes rows clickable (also with Enter and Space) and `activeRowId` highlights one. Clicks on buttons, links and checkboxes inside a row do not count." } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText("Eko Wijaya 1"));
    await expect(canvas.getByTestId("active")).toHaveTextContent("row-5");
    await expect(canvas.getByText("Eko Wijaya 1").closest("tr")).toHaveAttribute("aria-current", "true");
  },
};

export const PaginationClientSide: Story = {
  name: "Pagination — Client-side",
  args: { columns: customColumns, data: sampleRows(53), pagination: { type: "client", pageSize: 10, pageSizeOptions: [10, 20, 50] } },
  parameters: { docs: { description: { story: "The table pages `data` itself. Pass every row; sorting applies to all of them before paging." } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Menampilkan 10 dari 53 data")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Halaman Berikutnya" }));
    await expect(canvas.getByText("Adi Pratama 2")).toBeInTheDocument();
  },
};

const allRows = sampleRows(53);

function ServerPaginationTable({ variant, withCount = true }: { variant?: "arrows" | "numbered"; withCount?: boolean }) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const data = useMemo(() => allRows.slice(page * pageSize, (page + 1) * pageSize), [page, pageSize]);
  const base = {
    type: "server" as const,
    page,
    pageSize,
    onPageChange: setPage,
    onPageSizeChange: (size: number) => {
      setPageSize(size);
      setPage(0);
    },
    pageSizeOptions: [10, 20, 50],
  };
  let pagination;
  if (variant === "numbered") pagination = { ...base, variant, totalCount: allRows.length };
  else if (withCount) pagination = { ...base, totalCount: allRows.length };
  else pagination = { ...base, hasNextPage: (page + 1) * pageSize < allRows.length };
  return (
    <>
      <BaseDatatable columns={customColumns} data={data} getRowId={getSampleRowId} pagination={pagination} />
      <Typography variant="body2" sx={{ mt: 1, fontFamily: "monospace" }} data-testid="request">
        {`GET /data?page=${page + 1}&limit=${pageSize}`}
      </Typography>
    </>
  );
}

export const PaginationServerSide: Story = {
  name: "Pagination — Server-side",
  render: () => <ServerPaginationTable />,
  parameters: { docs: { description: { story: "The parent slices the data and supplies `totalCount`. The table shows the page it is given and reports page and page size changes." } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Halaman Berikutnya" }));
    await expect(canvas.getByTestId("request")).toHaveTextContent("GET /data?page=2&limit=10");
  },
};

export const PaginationServerSideNumbered: Story = {
  name: "Pagination — Server-side (numbered)",
  render: () => <ServerPaginationTable variant="numbered" />,
  parameters: { docs: { description: { story: "`variant: \"numbered\"` shows page numbers instead of arrows. It needs `totalCount`." } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Go to page 3" }));
    await expect(canvas.getByTestId("request")).toHaveTextContent("GET /data?page=3&limit=10");
  },
};

export const PaginationServerSideTanpaCount: Story = {
  name: "Pagination — Server-side tanpa count",
  render: () => <ServerPaginationTable withCount={false} />,
  parameters: { docs: { description: { story: "For a server that cannot count. The bar shows \"Menampilkan n data\" and next stays enabled until `hasNextPage` is `false`." } } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Menampilkan 10 data")).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Halaman Berikutnya" })).toBeEnabled();
  },
};

export const Loading: Story = {
  args: { loading: true },
  parameters: { docs: { description: { story: "While `loading`, a spinner replaces the rows." } } },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("status", { name: "Memuat data" })).toBeInTheDocument();
  },
};

export const EmptyState: Story = {
  name: "Empty State",
  args: { data: [] },
  parameters: { docs: { description: { story: "With no rows the table shows an illustration and a message." } } },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Data Tidak Ditemukan")).toBeInTheDocument();
  },
};

export const EmptyStateKustom: Story = {
  name: "Empty State — Kustom",
  args: {
    data: [],
    emptyState: () => (
      <tr>
        <td colSpan={4} style={{ padding: 32, textAlign: "center", border: "1px solid #E0E0E0" }}>
          <Box sx={{ fontWeight: 700 }}>Belum ada data</Box>
          <Box sx={{ color: "#4B5565" }}>Tambahkan data pertama Anda.</Box>
        </td>
      </tr>
    ),
  },
  parameters: { docs: { description: { story: "`emptyState` takes a table row, or a function returning one, to replace the default." } } },
};

const footerColumns: DatatableColumn<SampleRow>[] = [
  { accessorKey: "nama", header: "Nama", footer: "Total" },
  { accessorKey: "kota", header: "Kota" },
  {
    accessorKey: "jumlah",
    header: "Jumlah",
    meta: { align: "right" },
    cell: ({ getValue }) => formatRupiah(Number(getValue())),
    footer: () => formatRupiah(rows.reduce((sum, row) => sum + row.jumlah, 0)),
  },
];

export const BarisFooter: Story = {
  name: "Baris Footer",
  args: { columns: footerColumns, showFooter: true, footerBgColor: "#F7F7F7" },
  parameters: { docs: { description: { story: "`showFooter` adds a row built from each column's `footer`, for totals." } } },
};
