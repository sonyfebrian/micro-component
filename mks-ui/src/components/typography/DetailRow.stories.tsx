import type { Meta, StoryObj } from "@storybook/react-vite";
import { DetailRow } from "./DetailRow.js";

const meta = {
  title: "Components/Typography/Detail row",
  component: DetailRow,
  args: { label: "Nama", value: "Budi Santoso" },
  argTypes: {
    label: { control: "text", description: "Left column." },
    value: { control: "text", description: "Right column. An empty value is shown as `-`." },
    isCapitalize: { control: "boolean", description: "Upper-cases the value." },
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
        component: "A \"label : value\" row on a three-column grid, used to list the details of a record.",
      },
    },
    mks: {
      heading: "Typography: Detail row",
      imports: ["DetailRow"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/typographies/detail-row.jsx`. The Tailwind grid classes became `sx`.",
            "`isCapitalize` upper-cases the value, as before.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof DetailRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EmptyValue: Story = {
  args: { label: "Alamat", value: "" },
};

export const Uppercase: Story = {
  args: { label: "Kota", value: "bandung", isCapitalize: true },
};
