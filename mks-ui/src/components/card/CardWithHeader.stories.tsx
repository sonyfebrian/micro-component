import { Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardWithHeader } from "./CardWithHeader.js";
import { SearchIcon } from "../accordion/icons.js";
import { ButtonDefault } from "../button/ButtonDefault.js";

const meta = {
  title: "Components/Card/With header",
  component: CardWithHeader,
  args: { label: "Data pemohon", children: <Typography variant="body2">Isi kartu ditampilkan di bawah header.</Typography> },
  argTypes: {
    label: { control: "text", description: "Header title." },
    icon: { control: false, description: "Element before the title." },
    endComponent: { control: false, description: "Element at the right end of the header row, vertically centered." },
    colorHeader: { control: "color", description: "Header background. A colored header also gets 12px padding and a 7px radius." },
    children: { control: false, description: "Card content, in a 14px / 20px text block." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 560 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Card with a titled header row, an optional end component and the content below, with the MKS radius and " +
          "elevation. The most used card of the main app (20 files). It accepts every MUI `Card` prop.",
      },
    },
    mks: {
      heading: "Card: With header",
      imports: ["CardWithHeader"],
      sections: [
        {
          title: "Theme dependency",
          markdown: [
            "The card's top padding (15px) and width (100%) come from the `MuiCard` override of the MKS theme. Use",
            "`createMksTheme()` to get the same look as the main app.",
          ].join("\n"),
        },
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`className`, `onClick` and other props go to the `Card` root, as in every MUI component. The webapp",
            "passed them to the inner text block.",
            "",
            "The webapp component also accepted `textColor` and set a 20px title. MUI 9 no longer applies those",
            "props to the title (`Typography` dropped its system props), so the webapp shows the default `h5` title",
            "(18px, weight 600) in the header color, whatever `textColor` is. This component renders what the webapp",
            "renders today and has no `textColor` prop.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof CardWithHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
  args: { icon: <SearchIcon /> },
};

export const WithEndComponent: Story = {
  args: { endComponent: <ButtonDefault model="outline" sx={{ width: "auto" }}>Ubah</ButtonDefault> },
};

export const ColoredHeader: Story = {
  args: { colorHeader: "#EAF5FF" },
};
