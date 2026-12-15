import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ButtonContained } from "./ButtonContained.js";

const meta = {
  title: "Components/Button/Contained",
  component: ButtonContained,
  args: { children: "Simpan", colorType: "primary", onClick: fn() },
  argTypes: {
    colorType: {
      control: "select",
      options: ["primary", "secondary"],
      description: "Brand color. When omitted, the background uses the MUI theme's primary color.",
      table: { type: { summary: '"primary" | "secondary"' } },
    },
    children: { control: "text", description: "Button label." },
    disabled: { control: "boolean", description: "Disables the button and applies the grey disabled style." },
    fullWidth: { control: "boolean", description: "Stretches the button to the width of its container." },
    size: { control: "select", options: ["small", "medium", "large"], description: "MUI button size." },
    onClick: { control: false, description: "Click handler. Calls appear in the Actions panel." },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Filled MUI `Button` with the MKS brand colors, for the main action of a view. " +
          "It accepts every MUI `Button` prop except `variant`.",
      },
    },
    mks: {
      heading: "Button: Contained",
      imports: ["ButtonContained"],
      sections: [
        {
          title: "Color prop",
          markdown: [
            "Preset colors: `primary` (`#00529C`) and `secondary` (`#ED6E12`).",
            "",
            "Hover and pressed states darken the background by 10%. Without `colorType` the background",
            "comes from the theme's primary color, so the button follows the app theme (see **Theme fallback**).",
          ].join("\n"),
        },
        {
          title: "Behavior",
          markdown: [
            "- `sx` can be an object, a function or an array, and always overrides the package styles.",
            "- The ref is forwarded to the `<button>` element.",
            "- Disabled buttons use a grey fill and `rgba(0, 0, 0, 0.26)` text.",
            "- Hover, pressed and keyboard focus add the same shadows as `theme.shadows[3]`, `[8]` and `[6]`.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/buttons/contained.jsx`. The package does not add the Tailwind",
            "`cursor-pointer` class, because MUI buttons already show a pointer cursor.",
            "`className` is passed through unchanged.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof ButtonContained>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole("button");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { colorType: "secondary", children: "Kirim sekarang" },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Menunggu" },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(button).toBeDisabled();
    // A disabled button has pointer-events: none, so a real click cannot reach it.
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Small: Story = {
  args: { size: "small", children: "Simpan" },
};

export const Large: Story = {
  args: { size: "large", children: "Simpan" },
};

export const FullWidth: Story = {
  args: { fullWidth: true, children: "Simpan perubahan" },
  parameters: { layout: "padded" },
};

export const ThemeFallback: Story = {
  args: { colorType: undefined, children: "Uses theme primary" },
  parameters: {
    docs: { description: { story: "Without `colorType`, the button uses the active MUI theme's primary color." } },
  },
};
