import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoaderSkeleton } from "./LoaderSkeleton.js";

const meta = {
  title: "Components/Utility/Loader skeleton",
  component: LoaderSkeleton,
  argTypes: {
    sx: { control: false, description: "MUI `sx`. Always overrides the package styles." },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 240, height: 48, display: "flex" }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Grey shimmering placeholder bar, at least 134 x 23px, for content that is still loading. It fills the height of " +
          "its parent minus 12px.",
      },
    },
    mks: {
      heading: "Utility: Loader skeleton",
      imports: ["LoaderSkeleton"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`atoms/loader/skeleton/skeleton.jsx` was exported as `Skeleton` and styled by a CSS module. It is named `LoaderSkeleton`",
            "here, to avoid clashing with MUI's `Skeleton`, and uses an emotion keyframe animation, so no CSS file is needed.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof LoaderSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
