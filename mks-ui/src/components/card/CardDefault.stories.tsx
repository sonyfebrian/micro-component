import { Stack, Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardDefault } from "./CardDefault.js";

const meta = {
  title: "Components/Card/Default",
  component: CardDefault,
  args: { children: "Konten ringkasan" },
  argTypes: {
    children: { control: "text", description: "Card content, wrapped in a 14px / 20px text block." },
    sx: { control: false, description: "MUI `sx`. Always overrides the package styles." },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "MUI `Card` with the MKS radius (7px) and elevation (`theme.shadows[9]`). " +
          "It accepts every MUI `Card` prop and forwards its ref to the card element.",
      },
    },
    mks: {
      heading: "Card: Default",
      imports: ["CardDefault"],
      sections: [
        {
          title: "Theme dependency",
          markdown: [
            "The card's padding (15px) and width (100%) come from the `MuiCard` override in the MKS theme,",
            "not from the component. Wrap the app in `createMksTheme()` to get the same look as the main app.",
            "Without it the card has no padding.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "In `atoms/card/default.jsx`, `className`, `onClick` and other props went to an inner `div`.",
            "Here they go to the `Card` root, as in every MUI component. The inner text block still",
            "uses `text-sm` sizing (14px / 20px).",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof CardDefault>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithContent: Story = {
  render: () => (
    <CardDefault sx={{ width: 360 }}>
      <Stack spacing={0.5}>
        <Typography variant="overline" color="text.secondary">Ringkasan</Typography>
        <Typography variant="h6">Data tersimpan</Typography>
      </Stack>
    </CardDefault>
  ),
};

export const CustomStyle: Story = {
  args: { children: "Kartu dengan lebar dan radius sendiri", sx: { width: 320, borderRadius: "12px" } },
};
