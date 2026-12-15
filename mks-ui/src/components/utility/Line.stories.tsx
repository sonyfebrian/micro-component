import type { Meta, StoryObj } from "@storybook/react-vite";
import { Line } from "./Line.js";

const meta = {
  title: "Components/Utility/Line",
  component: Line,
  args: {},
  argTypes: {
    color: { control: "color", description: "Line color.", table: { defaultValue: { summary: "#EDEEF0" } } },
    dashed: { control: "boolean", description: "Draws a 2px dashed line instead of a solid 2px bar." },
    sx: { control: false, description: "MUI `sx`. Always overrides the package styles." },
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
        component: "Full-width horizontal rule with 16px vertical margin. It spans four columns when placed in a grid.",
      },
    },
    mks: {
      heading: "Utility: Line",
      imports: ["Line"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: ["Same props as `atoms/shape/Line.jsx`, which exported it as a default export. It is a named export here."].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof Line>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {};

export const Dashed: Story = {
  args: { dashed: true, color: "#BDBDBD" },
};
