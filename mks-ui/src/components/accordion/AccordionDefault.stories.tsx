import { Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { AccordionDefault } from "./AccordionDefault.js";

const meta = {
  title: "Components/Accordion/Default",
  component: AccordionDefault,
  args: {
    title: "Informasi",
    children: <Typography variant="body2">Konten dapat ditampilkan atau disembunyikan oleh pengguna.</Typography>,
  },
  argTypes: {
    title: { control: "text", description: "Summary text, shown in bold." },
    icon: { control: false, description: "Optional element after the title, shown in `#00871F` with an 8px left margin." },
    expandIcon: { control: false, description: "Replaces the default chevron." },
    summarySx: { control: false, description: "`sx` for the summary bar. Overrides the package styles." },
    detailsSx: { control: false, description: "`sx` for the content area. Overrides the package styles." },
    defaultExpanded: { control: "boolean" },
    children: { control: false, description: "Content shown when expanded." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 480 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "MUI `Accordion` with the MKS summary bar (light blue, 8px radius, at least 64px high) and 24px horizontal content padding. " +
          "It accepts every MUI `Accordion` prop; `sx` styles the accordion root.",
      },
    },
    mks: {
      heading: "Accordion: Default",
      imports: ["AccordionDefault"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`atoms/accordion/default.jsx` used `sx` for the summary and `sxBody` for the content.",
            "Here the names follow the MUI parts:",
            "",
            "| mks_webapp | @mks-ui/core |",
            "|---|---|",
            "| `sx` | `summarySx` |",
            "| `sxBody` | `detailsSx` |",
            "| `expandIcon` | `expandIcon` |",
            "| `icon` | `icon` |",
            "",
            "`sx` now styles the accordion root, as in every MUI component. The webapp's hard-coded",
            "`aria-controls` and `id` (`panel1a-*`) are not reproduced, because they repeat on every accordion.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof AccordionDefault>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const content = canvas.getByText("Konten dapat ditampilkan atau disembunyikan oleh pengguna.");
    await expect(content).not.toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Informasi" }));
    await waitFor(() => expect(content).toBeVisible());
  },
};

export const Expanded: Story = {
  args: { defaultExpanded: true },
};

export const WithIcon: Story = {
  args: { defaultExpanded: true, icon: <span aria-hidden="true">●</span> },
};

export const CustomStyle: Story = {
  args: {
    defaultExpanded: true,
    summarySx: { backgroundColor: "#EAF5FF" },
    detailsSx: { px: 1 },
  },
};
