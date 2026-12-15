import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ButtonTextBorderless } from "./ButtonTextBorderless.js";

const meta = {
  title: "Components/Button/Text",
  component: ButtonTextBorderless,
  args: { children: "Lihat detail", colorType: "primary", onClick: fn() },
  argTypes: {
    colorType: {
      control: "select",
      options: ["primary", "secondary", "default", "danger"],
      description: "Brand color. `primary` and `secondary` also color the text; all four fill the background on hover.",
      table: { type: { summary: '"primary" | "secondary" | "default" | "danger"' } },
    },
    children: { control: "text", description: "Button label." },
    disabled: { control: "boolean" },
    onClick: { control: false, description: "Click handler. Calls appear in the Actions panel." },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Borderless MUI text `Button` with the MKS brand colors, for low-emphasis actions. " +
          "It accepts every MUI `Button` prop except `variant`.",
      },
    },
    mks: {
      heading: "Button: Text",
      imports: ["ButtonTextBorderless"],
      sections: [
        {
          title: "Hover",
          markdown: [
            "On hover the background fills with the brand color and the text turns white.",
            "",
            "**Difference from mks_webapp.** `atoms/buttons/text-only.jsx` fills the hover background with the same",
            "color as the text, so the label of a `primary` or `secondary` button disappears while hovered.",
            "The text turns white here. The component is used in 2 files of the webapp.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `text-only.jsx` (exported there as `ButtonTextBorderless`). The package does not add",
            "the Tailwind `cursor-pointer` class. `className` is passed through unchanged.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof ButtonTextBorderless>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { colorType: "secondary", children: "Ubah" },
};

export const Default: Story = {
  args: { colorType: "default", children: "Batal" },
};

export const Danger: Story = {
  args: { colorType: "danger", children: "Hapus" },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Nonaktif" },
};
