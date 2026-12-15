import { Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FadeIn } from "./FadeIn.js";

const meta = {
  title: "Components/Utility/Fade in",
  component: FadeIn,
  args: { children: <Typography>Konten muncul perlahan setelah dimuat.</Typography> },
  argTypes: {
    children: { control: false, description: "Content to fade in." },
    style: { control: false, description: "Extra style for the wrapping `div`." },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Wrapper that fades its content in over 300ms after it mounts (67 files in the main app). Extra props go to " +
          "the wrapping `div`. Reload the story to see the effect.",
      },
    },
    mks: {
      heading: "Utility: Fade in",
      imports: ["FadeIn"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "Same behavior as `atoms/transitions/fade-in.jsx`, which exported it as a default export. It is a named export here.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof FadeIn>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
