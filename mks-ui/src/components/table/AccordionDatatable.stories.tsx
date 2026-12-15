import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import type { RowSelectionState } from "@tanstack/react-table";
import { AccordionDatatable } from "./AccordionDatatable.js";
import { customColumns, getSampleRowId, sampleRows } from "../../stories/datatable-sample.js";
import type { SampleRow } from "../../stories/datatable-sample.js";

const rows = sampleRows(6);

const meta = {
  title: "Components/Table/AccordionDatatable",
  component: AccordionDatatable<SampleRow>,
  args: { title: "Daftar pemohon", columns: customColumns, data: rows, getRowId: getSampleRowId, "aria-label": "Daftar pemohon" },
  argTypes: {
    title: { control: "text", description: "Header title, shown in bold." },
    titleSecondary: { control: "text", description: "Text at the right end of the header." },
    icon: { control: false, description: "`undefined` shows a search icon, `null` shows none, any element replaces it." },
    customHeader: { control: "color", description: "Header background.", table: { defaultValue: { summary: "#084F8C" } } },
    colorText: { control: "color", description: "Header text color.", table: { defaultValue: { summary: "white" } } },
    isClose: { control: "boolean", description: "Starts collapsed." },
    boxShadow: { control: "boolean", description: "`false` replaces the card shadow with a thin grey border." },
    expandable: { control: "boolean", description: "`false` renders a header and table that cannot be collapsed." },
    columns: { control: false, description: "Column definitions: see BaseDatatable.", table: { type: { summary: "DatatableColumn<TData>[]" } } },
    data: { control: false, description: "Rows to show.", table: { type: { summary: "TData[]" } } },
    loading: { control: "boolean", description: "Shows a spinner instead of the rows." },
    selectable: { control: "boolean", description: "Adds a checkbox column." },
    pagination: { control: false, description: "Adds the footer bar: see BaseDatatable.", table: { type: { summary: "DatatablePagination" } } },
    sorting: { control: false, description: "Controlled sort state." },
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
          "A `BaseDatatable` inside a `FilterAccordion`: a blue header bar that collapses the whole table. It takes the props " +
          "of both, so everything on the BaseDatatable page works here too. This is how most list pages of the main app are laid out.",
      },
    },
    mks: {
      heading: "Table: AccordionDatatable",
      imports: ["AccordionDatatable"],
      sections: [
        {
          title: "Props",
          markdown: [
            "The header takes the `FilterAccordion` props (`title`, `titleSecondary`, `icon`, `customHeader`, `colorText`,",
            "`colorIcon`, `isClose`, `align`, `boxShadow`, `expandable`). The table takes every `BaseDatatable` prop.",
            "The table sits in the accordion's content area, which has 24px of horizontal padding.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof AccordionDatatable<SampleRow>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cell = canvas.getByText("Adi Pratama 1");
    await expect(cell).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: /Daftar pemohon/ }));
    await waitFor(() => expect(cell).not.toBeVisible());
  },
};

export const DenganPagination: Story = {
  name: "Dengan Pagination",
  args: { data: sampleRows(53), pagination: { type: "client", pageSize: 10, pageSizeOptions: [10, 20, 50] } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Menampilkan 10 dari 53 data")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Halaman Berikutnya" }));
    await expect(canvas.getByText("Adi Pratama 2")).toBeInTheDocument();
  },
};

function SelectionAccordion() {
  const [selection, setSelection] = useState<RowSelectionState>({});
  const count = Object.values(selection).filter(Boolean).length;
  return (
    <AccordionDatatable
      title="Daftar pemohon"
      titleSecondary={`${count} dipilih`}
      columns={customColumns}
      data={rows}
      getRowId={getSampleRowId}
      selectable
      rowSelection={selection}
      onRowSelectionChange={setSelection}
    />
  );
}

export const DenganSelection: Story = {
  name: "Dengan Selection",
  render: () => <SelectionAccordion />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("checkbox", { name: "Pilih baris 1" }));
    await userEvent.click(canvas.getByRole("checkbox", { name: "Pilih baris 3" }));
    await expect(canvas.getByText("2 dipilih")).toBeInTheDocument();
  },
};

export const DenganSorting: Story = {
  name: "Dengan Sorting",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByRole("columnheader", { name: "Kota" });
    await userEvent.click(header);
    await expect(header).toHaveAttribute("aria-sort", "ascending");
  },
};

export const LoadingState: Story = {
  name: "Loading State",
  args: { loading: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("status", { name: "Memuat data" })).toBeInTheDocument();
  },
};

export const EmptyState: Story = {
  name: "Empty State",
  args: { data: [], titleSecondary: "0 data" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Data Tidak Ditemukan")).toBeInTheDocument();
  },
};
