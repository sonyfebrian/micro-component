import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardWithoutHeader } from "./CardWithoutHeader.js";

const meta = {
  title: "Components/Card/Without header",
  component: CardWithoutHeader,
  args: { children: "Konten kartu tanpa header." },
  argTypes: {
    bgColor: { control: "color", description: "Background color.", table: { defaultValue: { summary: "#eaf3fa" } } },
    children: { control: "text", description: "Card content, in a 14px / 20px text block." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Tinted card without a header: a full-height panel that stacks its content with 20px vertical padding. " +
          "It accepts every MUI `Card` prop.",
      },
    },
    mks: {
      heading: "Card: Without header",
      imports: ["CardWithoutHeader"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/card/without-header.jsx`. `className` and other props go to the `Card` root instead of",
            "the inner text block. The card gets padding and width from the `MuiCard` override of the MKS theme,",
            "so use `createMksTheme()`.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof CardWithoutHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WhiteBackground: Story = {
  args: { bgColor: "#FFFFFF" },
};
