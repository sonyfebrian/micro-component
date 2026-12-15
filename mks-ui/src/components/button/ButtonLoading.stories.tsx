import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ButtonLoading } from "./ButtonLoading.js";

const meta = {
  title: "Components/Button/Loading",
  component: ButtonLoading,
  args: { children: "Kirim", loading: false, onClick: fn() },
  argTypes: {
    loading: { control: "boolean", description: "Shows a white loading indicator and disables the button." },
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
          "Full-width contained MUI `Button` for actions that take a moment, such as submitting a form. " +
          "It accepts every MUI `Button` prop except `variant`.",
      },
    },
    mks: {
      heading: "Button: Loading",
      imports: ["ButtonLoading"],
      sections: [
        {
          title: "Migrating from mks_webapp",
          markdown: [
            "`atoms/buttons/loading.jsx` wrapped `LoadingButton` from `@mui/lab`. MUI 9 has the same",
            "feature built into `Button` (`loading`), so this component needs no `@mui/lab` and `@mui/lab`",
            "is not a peer dependency. The props are the same. The background comes from the theme's primary color,",
            "so use `createMksTheme()` to get the MKS blue.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<typeof ButtonLoading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("button")).toBeDisabled();
  },
};
