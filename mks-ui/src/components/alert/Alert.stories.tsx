import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AlertInfo } from "./AlertInfo.js";
import { AlertWarning } from "./AlertWarning.js";

const meta = {
  title: "Components/Alert",
  component: AlertInfo,
  args: { children: "Perubahan tersimpan." },
  argTypes: {
    title: { control: "text", description: "Optional title shown above the message." },
    color: { control: "color", description: "Background color. Defaults to the MKS information color (`#EAF5FF`)." },
    icon: { control: false, description: "Replaces the default info icon." },
    onClose: { control: false, description: "When set, a close button is shown." },
    children: { control: "text", description: "Message." },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Informational (`AlertInfo`) and warning (`AlertWarning`) banners built on MUI `Alert`, " +
          "with the MKS background, 8px radius and info icon. Both accept every MUI `Alert` prop " +
          "except `severity` and `color`; `color` here sets the background.",
      },
    },
    mks: {
      imports: ["AlertInfo", "AlertWarning"],
      sections: [
        {
          title: "Colors",
          markdown: [
            "| Component | Background | Icon |",
            "|---|---|---|",
            "| `AlertInfo` | `#EAF5FF` | `#00529C` |",
            "| `AlertWarning` | `#FDF2D0` | `#F2C94C` |",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/alert/info.jsx` and `warning.jsx`. Both components render MUI's `info`",
            "severity, as in the main app. The `successIcon` and `standard*` overrides in the webapp theme",
            "no longer apply on MUI 9, so they are not part of the MKS theme.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof AlertInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Warning: Story = {
  render: (args) => <AlertWarning {...args}>Periksa kembali sebelum melanjutkan.</AlertWarning>,
};

export const WithTitle: Story = {
  args: { title: "Informasi", children: "Perubahan tersimpan." },
};

export const Closable: Story = {
  args: { title: "Informasi", children: "Pesan ini dapat ditutup.", onClose: fn() },
};

export const CustomColor: Story = {
  args: { color: "#EAF3FA", children: "Latar belakang disesuaikan." },
};
