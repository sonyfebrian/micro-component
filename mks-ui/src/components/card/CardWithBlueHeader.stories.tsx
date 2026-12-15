import { Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardWithBlueHeader } from "./CardWithBlueHeader.js";
import { SearchIcon } from "../accordion/icons.js";

const meta = {
  title: "Components/Card/Blue header",
  component: CardWithBlueHeader,
  args: { label: "Ringkasan", children: <Typography variant="body2" sx={{ p: 2 }}>Isi kartu ditampilkan di bawah bar biru.</Typography> },
  argTypes: {
    label: { control: "text", description: "Header title, shown as an `h6` in white." },
    icon: { control: false, description: "Element before the title." },
    children: { control: false, description: "Card content, in a 14px / 20px text block." },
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
        component: "Outlined card with a solid blue header bar and a 20px radius. It accepts every MUI `Card` prop.",
      },
    },
    mks: {
      heading: "Card: Blue header",
      imports: ["CardWithBlueHeader"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/card/with-blue-header.jsx`. `className` and other props go to the `Card` root instead of",
            "the inner text block.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof CardWithBlueHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
  args: { icon: <SearchIcon sx={{ color: "#FFFFFF" }} /> },
};
