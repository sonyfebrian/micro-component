import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckboxDefault } from "./CheckboxDefault.js";

const meta = {
  title: "Components/Checkbox",
  component: CheckboxDefault,
  args: { slotProps: { input: { "aria-label": "Pilih" } } },
  argTypes: {
    checked: { control: "boolean", description: "Controlled value. Omit it to leave the checkbox uncontrolled." },
    defaultChecked: { control: "boolean" },
    disabled: { control: "boolean" },
    icon: { control: false, description: "Replaces the rounded unchecked icon." },
    checkedIcon: { control: false, description: "Replaces the rounded checked icon." },
    onChange: { action: "changed", description: "MUI signature: `(event, checked)`." },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "MUI `Checkbox` with the MKS rounded icons (grey outline, blue check). " +
          "It accepts every MUI `Checkbox` prop. Give it an accessible name with `slotProps.input`.",
      },
    },
    mks: {
      imports: ["CheckboxDefault"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`molecules/checkbox/default.jsx` defaulted `checked` to `false` and called `onChange(!checked)`.",
            "This component follows MUI: it is uncontrolled unless you pass `checked`, and `onChange`",
            "receives `(event, checked)`.",
            "",
            "```tsx",
            "// mks_webapp",
            "<CheckboxDefault checked={value} onChange={(next) => setValue(next)} />",
            "",
            "// @mks-ui/core",
            "<CheckboxDefault checked={value} onChange={(_event, next) => setValue(next)} />",
            "```",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof CheckboxDefault>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

function ControlledCheckbox() {
  const [checked, setChecked] = useState(true);
  return (
    <CheckboxDefault
      checked={checked}
      onChange={(_event, next) => setChecked(next)}
      slotProps={{ input: { "aria-label": "Setuju" } }}
    />
  );
}

export const Controlled: Story = {
  render: () => <ControlledCheckbox />,
};
