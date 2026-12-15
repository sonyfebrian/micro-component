import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardNotification } from "./CardNotification.js";

const meta = {
  title: "Components/Card/Notification",
  component: CardNotification,
  args: { children: "Dokumen sedang diperiksa oleh tim terkait." },
  argTypes: {
    children: { control: "text", description: "Notice text, in a 14px / 20px text block." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 420 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Outlined, light blue card for short notices. It accepts every MUI `Card` prop.",
      },
    },
    mks: {
      heading: "Card: Notification",
      imports: ["CardNotification"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same props as `atoms/card/notification.jsx`. `className` and other props go to the `Card` root instead of",
            "the inner text block.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof CardNotification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
