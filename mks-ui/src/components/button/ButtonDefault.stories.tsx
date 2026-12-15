import { Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ButtonDefault } from "./ButtonDefault.js";

const meta = {
  title: "Components/Button/Default",
  component: ButtonDefault,
  args: { model: "fill", color: "#00529C", children: "Simpan", onClick: fn() },
  argTypes: {
    model: {
      control: "select",
      options: ["fill", "outline", "text"],
      description: "`fill` is solid, `outline` has a border, `text` has neither.",
      table: { type: { summary: '"fill" | "outline" | "text"' } },
    },
    color: {
      control: "color",
      description: "Hex, rgb or hsl color. The fill for `fill`, the text and border for `outline` and `text`.",
      table: { defaultValue: { summary: "#00529C" } },
    },
    popover: { control: "boolean", description: "Opens a popover under the button on click." },
    popoverContent: { control: false, description: "Popover content. Called with `{ close }`." },
    popoverWidth: { control: "text", description: "Minimum width of the popover.", table: { defaultValue: { summary: "300px" } } },
    children: { control: "text", description: "Button label." },
    disabled: { control: "boolean" },
    onClick: { control: false, description: "Click handler. Calls appear in the Actions panel." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The button used across the main app: a **full-width** MUI `Button` with three looks " +
          "(`fill`, `outline`, `text`) in any color, and an optional popover. It accepts every MUI `Button` prop " +
          "except `variant` and `color`.",
      },
    },
    mks: {
      heading: "Button: Default",
      imports: ["ButtonDefault"],
      sections: [
        {
          title: "Models",
          markdown: [
            "| `model` | Background | Text | Border | Hover |",
            "|---|---|---|---|---|",
            "| `fill` | `color` | white | none | background 10% darker |",
            "| `outline` | white | `color` | 1px `color` | light grey background, text 10% darker |",
            "| `text` | white | `color` | none | barely grey background, text 10% darker |",
            "",
            "`color` must be a hex, rgb or hsl value, because hover shades are computed from it.",
            "It defaults to the MKS primary, `#00529C`.",
          ].join("\n"),
        },
        {
          title: "Popover",
          markdown: [
            "Set `popover` to open a MUI `Popover` under the button. `popoverContent` receives `{ close }`",
            "so the content can dismiss itself. Without content, the popover says \"Tidak ada konten\".",
            "`onClick` still runs when `popover` is set.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/buttons/default.jsx` (used in 134 files), with these differences:",
            "",
            "- `model` is required and `color` defaults to `#00529C`. In the webapp a missing `color` threw while",
            "  computing the hover shade.",
            "- The webapp's `className` replaced its built-in `w-full cursor-pointer`, so passing any `className` made",
            "  the button lose its full width. Here the width is part of `sx` and stays; use `sx={{ width: \"auto\" }}`.",
            "- The text-button padding (`5px 15px`) and `textTransform: none` come from the MKS theme in the webapp",
            "  and are built in here, so the button looks the same under any theme.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof ButtonDefault>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fill: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Outline: Story = {
  args: { model: "outline", children: "Batal" },
};

export const Text: Story = {
  args: { model: "text", children: "Lihat detail" },
};

export const CustomColor: Story = {
  args: { model: "fill", color: "#ED6E12", children: "Kirim sekarang" },
};

export const Disabled: Story = {
  args: { disabled: true, children: "Menunggu" },
};

export const NotFullWidth: Story = {
  args: { sx: { width: "auto" }, children: "Simpan" },
  parameters: { docs: { description: { story: "Override the default full width with `sx`." } } },
};

export const WithPopover: Story = {
  args: {
    model: "outline",
    children: "Pilih tindakan",
    popover: true,
    popoverWidth: "240px",
  },
  render: (args) => (
    <ButtonDefault
      {...args}
      popoverContent={({ close }) => (
        <>
          <Typography variant="body2" sx={{ mb: 1 }}>Isi popover dapat berisi tindakan.</Typography>
          <ButtonDefault model="text" onClick={close}>Tutup</ButtonDefault>
        </>
      )}
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Pilih tindakan" }));
    const body = within(canvasElement.ownerDocument.body);
    const text = await body.findByText("Isi popover dapat berisi tindakan.");
    await waitFor(() => expect(text).toBeVisible());
    await userEvent.click(body.getByRole("button", { name: "Tutup" }));
  },
};
