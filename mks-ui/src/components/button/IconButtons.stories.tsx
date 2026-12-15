import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { SearchIcon } from "../accordion/icons.js";
import { IconButtons } from "./IconButtons.js";

const meta = {
  title: "Components/Button/Icon button",
  component: IconButtons,
  args: { "aria-label": "Cari", children: <SearchIcon />, color: "primary", onClick: fn() },
  argTypes: {
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "success", "error", "warning", "info"],
      description: "MUI icon button color. On hover the background fills with the theme color.",
    },
    size: { control: "select", options: ["small", "medium", "large"] },
    children: { control: false, description: "The icon." },
    disabled: { control: "boolean" },
    onClick: { control: false, description: "Click handler. Calls appear in the Actions panel." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 120 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Full-width MUI `IconButton` with a 7px radius. It accepts every MUI `IconButton` prop. " +
          "Always give it an `aria-label`.",
      },
    },
    mks: {
      heading: "Button: Icon button",
      imports: ["IconButtons"],
      sections: [
        {
          title: "Theme dependency",
          markdown: [
            "The hover colors come from the `MuiIconButton` override of the MKS theme: a light background with",
            "primary text, or a solid theme color with white text for colored buttons. Use `createMksTheme()` to",
            "get the same look as the main app.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/buttons/iconButtons.jsx`. The package does not add the Tailwind",
            "`w-full cursor-pointer` classes: the width is part of `sx`, and MUI icon buttons already show a pointer cursor.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof IconButtons>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Cari" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const ErrorColor: Story = {
  args: { color: "error", "aria-label": "Hapus" },
};

export const Disabled: Story = {
  args: { disabled: true },
};
