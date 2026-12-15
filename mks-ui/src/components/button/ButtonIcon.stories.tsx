import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { SearchIcon } from "../accordion/icons.js";
import { ButtonIcon } from "./ButtonIcon.js";

const meta = {
  title: "Components/Button/Icon",
  component: ButtonIcon,
  args: { "aria-label": "Cari", children: <SearchIcon fontSize="small" />, onClick: fn() },
  argTypes: {
    variant: {
      control: "select",
      options: ["outlined", "contained", "text"],
      description: "MUI button variant.",
      table: { defaultValue: { summary: "outlined" } },
    },
    children: { control: false, description: "The icon." },
    disabled: { control: "boolean" },
    onClick: { control: false, description: "Click handler. Calls appear in the Actions panel." },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Small fixed-size (57 x 36) MUI `Button` for a single icon. Outlined unless `variant` is set. " +
          "It accepts every MUI `Button` prop. Always give it an `aria-label`.",
      },
    },
    mks: {
      heading: "Button: Icon",
      imports: ["ButtonIcon"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/buttons/icon.jsx`, which exported it as a default export. It is a named export here.",
            "`textTransform: none` comes from the MKS theme in the webapp and is built in here.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof ButtonIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Outlined: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Cari" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Contained: Story = {
  args: { variant: "contained" },
};

export const Disabled: Story = {
  args: { disabled: true },
};
