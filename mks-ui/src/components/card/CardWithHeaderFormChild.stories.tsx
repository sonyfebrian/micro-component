import { Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardWithHeaderFormChild } from "./CardWithHeaderFormChild.js";
import { ButtonDefault } from "../button/ButtonDefault.js";

const meta = {
  title: "Components/Card/Form section",
  component: CardWithHeaderFormChild,
  args: { label: "Informasi tambahan", children: <Typography variant="body2">Kolom formulir ditempatkan di sini.</Typography> },
  argTypes: {
    label: { control: "text", description: "Header title, shown as an `h6` in blue." },
    icon: { control: false, description: "Element before the title." },
    endComponent: { control: false, description: "Element at the right end of the header row, vertically centered." },
    children: { control: false, description: "Card content, in a 14px / 20px text block." },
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
          "Outlined card with a blue title and an optional end component, for a section inside a form. " +
          "It accepts every MUI `Card` prop.",
      },
    },
    mks: {
      heading: "Card: Form section",
      imports: ["CardWithHeaderFormChild"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/card/with-header-form-child.jsx`, which is also called `CardWithHeaderFormChild` there.",
            "`className` and other props go to the `Card` root instead of the inner text block.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof CardWithHeaderFormChild>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithEndComponent: Story = {
  args: { endComponent: <ButtonDefault model="text" sx={{ width: "auto" }}>Tambah</ButtonDefault> },
};
