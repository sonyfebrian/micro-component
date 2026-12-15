import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { SwitchDefault } from "./SwitchDefault.js";

const meta = {
  title: "Components/Switch",
  component: SwitchDefault,
  args: { slotProps: { input: { "aria-label": "Aktif" } }, onChange: fn() },
  argTypes: {
    label: { control: "text", description: "Optional label shown beside the switch." },
    checked: { control: "boolean", description: "Controlled value. Omit it to leave the switch uncontrolled." },
    defaultChecked: { control: "boolean" },
    disabled: { control: "boolean" },
    status: { control: "boolean", description: "Legacy alias for `defaultChecked`.", table: { category: "legacy" } },
    isDisabled: { control: "boolean", description: "Legacy alias for `disabled`.", table: { category: "legacy" } },
    onChange: { control: false, description: "MUI signature: `(event, checked)`. Calls appear in the Actions panel." },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Compact MUI `Switch` (28 x 16) with the MKS blue track. It accepts every MUI `Switch` prop " +
          "and renders with `role=\"switch\"`.",
      },
    },
    mks: {
      imports: ["SwitchDefault"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`atoms/switch/default.jsx` kept its own state, started from `status`, and showed the text",
            "\"Toggle ON\" or \"Toggle OFF\" when `label` was set. This component does neither:",
            "",
            "- State is MUI's: pass `checked` and `onChange(event, checked)` to control it.",
            "- `status` and `isDisabled` still work as aliases for `defaultChecked` and `disabled`.",
            "- `label` is shown as given, for example `label=\"Notifikasi\"`.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof SwitchDefault>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const toggle = within(canvasElement).getByRole("switch", { name: "Aktif" });
    await expect(toggle).not.toBeChecked();
    await userEvent.click(toggle);
    await expect(toggle).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const WithLabel: Story = {
  args: { label: "Notifikasi", slotProps: undefined },
};

export const Disabled: Story = {
  args: { disabled: true, label: "Tidak tersedia", slotProps: undefined },
};

function ControlledSwitch() {
  const [checked, setChecked] = useState(true);
  return <SwitchDefault checked={checked} label="Notifikasi" onChange={(_event, next) => setChecked(next)} />;
}

export const Controlled: Story = {
  render: () => <ControlledSwitch />,
};
