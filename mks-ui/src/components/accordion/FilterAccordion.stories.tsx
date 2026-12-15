import { Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { FilterAccordion } from "./FilterAccordion.js";

const meta = {
  title: "Components/Accordion/Filter",
  component: FilterAccordion,
  args: {
    title: "Filter pencarian",
    children: <Typography variant="body2">Kolom filter ditempatkan di sini.</Typography>,
  },
  argTypes: {
    title: { control: "text", description: "Header title, shown in bold." },
    titleSecondary: { control: "text", description: "Text at the right end of the header." },
    icon: { control: false, description: "`undefined` shows a search icon, `null` shows none, any element replaces it." },
    customHeader: { control: "color", description: "Header background.", table: { defaultValue: { summary: "#084F8C" } } },
    colorText: { control: "color", description: "Header text color.", table: { defaultValue: { summary: "white" } } },
    colorIcon: { control: "color", description: "Icon color. Defaults to the text color." },
    isClose: { control: "boolean", description: "Starts collapsed. Ignored when `expandable` is `false`." },
    align: { control: "inline-radio", options: ["left", "right"], description: "`right` pushes the title to the right end." },
    boxShadow: { control: "boolean", description: "`false` replaces the card shadow with a thin grey border.", table: { defaultValue: { summary: "true" } } },
    expandable: { control: "boolean", description: "`false` renders a header and content that cannot be collapsed.", table: { defaultValue: { summary: "true" } } },
    children: { control: false, description: "Content shown under the header." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 560 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Collapsible panel with a blue header bar and a card shadow, used for filter forms and grouped content " +
          "(49 files in the main app). It is open at the start.",
      },
    },
    mks: {
      heading: "Accordion: Filter",
      imports: ["FilterAccordion"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/accordion/filter-accordion.jsx`. The Tailwind layout classes became `sx`, and",
            "the hard-coded `aria-controls` and `id` (`panel1a-*`) are left to MUI, which generates unique ones.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof FilterAccordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const content = canvas.getByText("Kolom filter ditempatkan di sini.");
    await expect(content).toBeVisible();
    await userEvent.click(canvas.getByRole("button"));
    await waitFor(() => expect(content).not.toBeVisible());
  },
};

export const Collapsed: Story = {
  args: { isClose: true },
};

export const SecondaryTitle: Story = {
  args: { titleSecondary: "3 filter aktif" },
};

export const NoIcon: Story = {
  args: { icon: null },
};

export const NotCollapsible: Story = {
  args: { expandable: false },
};

export const WithBorder: Story = {
  args: { boxShadow: false },
};

export const CustomColors: Story = {
  args: { customHeader: "#EAF5FF", colorText: "#084F8C" },
};
