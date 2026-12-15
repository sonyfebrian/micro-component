import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextLabel } from "./TextLabel.js";

const meta = {
  title: "Components/Typography/Label",
  component: TextLabel,
  args: { children: "Nama lengkap" },
  argTypes: {
    children: { control: "text", description: "Label text." },
    sx: { control: false, description: "MUI `sx`. Always overrides the package styles." },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Bold 16px paragraph with 8px vertical margin, used as a field or section label (38 files in the main app). " +
          "It renders a `<p>` and accepts every paragraph prop.",
      },
    },
    mks: {
      heading: "Typography: Label",
      imports: ["TextLabel"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`atoms/typographies/label.jsx` styled the paragraph with Tailwind (`font-semibold text-base my-2`) and merged",
            "any `className` with `tailwind-merge`. Here the styles are `sx`, so a `className` no longer removes",
            "them: use `sx` to change the font weight, size or margin.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof TextLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomStyle: Story = {
  args: { sx: { fontWeight: 400, color: "text.secondary" } },
};
