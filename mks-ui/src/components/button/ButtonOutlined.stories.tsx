import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ButtonOutlined } from "./ButtonOutlined.js";

const meta = {
  title: "Components/Button/Outlined",
  component: ButtonOutlined,
  args: { children: "Kembali", colorType: "primary", onClick: fn() },
  argTypes: {
    colorType: {
      control: "select",
      options: ["primary", "secondary", "default", "danger"],
      description: "Brand color for the text, border and hover fill. When omitted, MUI's own outlined colors are used.",
      table: { type: { summary: '"primary" | "secondary" | "default" | "danger"' } },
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
          "Outlined MUI `Button` with the MKS brand colors, for secondary actions. " +
          "It accepts every MUI `Button` prop except `variant`.",
      },
    },
    mks: {
      heading: "Button: Outlined",
      imports: ["ButtonOutlined"],
      sections: [
        {
          title: "Color prop",
          markdown: [
            "Preset colors: `primary` (`#00529C`), `secondary` (`#ED6E12`), `default` (`#BDBDBD`) and `danger` (`#D64748`).",
            "",
            "The text and border use the color. On hover the button fills with the color and the text turns white.",
            "Without `colorType` the package sets no colors, so MUI's own outlined style applies.",
          ].join("\n"),
        },
        {
          title: "Behavior",
          markdown: [
            "- `sx` can be an object, a function or an array, and always overrides the package styles.",
            "- The ref is forwarded to the `<button>` element.",
            "- Disabled buttons use a grey fill and `rgba(0, 0, 0, 0.26)` text.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/buttons/outlined.jsx`. The package does not add the Tailwind",
            "`cursor-pointer` class. On MUI 9 the webapp's `MuiButton` theme override for",
            "`outlinedPrimary` no longer applies, so a button without `colorType` shows MUI's default hover in both.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof ButtonOutlined>;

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
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(button).toBeDisabled();
    // A disabled button has pointer-events: none, so a real click cannot reach it.
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const FullWidth: Story = {
  args: { fullWidth: true, children: "Kembali" },
  parameters: { layout: "padded" },
};

export const ThemeFallback: Story = {
  args: { colorType: undefined, children: "Uses MUI outlined style" },
  parameters: {
    docs: { description: { story: "Without `colorType`, the package sets no colors and MUI's outlined style applies." } },
  },
};
