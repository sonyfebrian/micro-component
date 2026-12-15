import { Stack, Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { ButtonContained } from "./ButtonContained.js";
import { ButtonOutlined } from "./ButtonOutlined.js";

type ColorType = "primary" | "secondary" | "default" | "danger";

interface PlaygroundArgs {
  variant: "contained" | "outlined";
  colorType?: ColorType;
  size: "small" | "medium" | "large";
  disabled: boolean;
  fullWidth: boolean;
  children: string;
  onClick: () => void;
}

/** Contained buttons only have the primary and secondary colors. */
function containedColor(colorType: ColorType | undefined): "primary" | "secondary" | undefined {
  return colorType === "primary" || colorType === "secondary" ? colorType : undefined;
}

function PlaygroundButton({ variant, colorType, children, ...rest }: PlaygroundArgs) {
  if (variant === "outlined") {
    return <ButtonOutlined colorType={colorType} {...rest}>{children}</ButtonOutlined>;
  }
  const unsupported = colorType !== undefined && containedColor(colorType) === undefined;
  return (
    <Stack spacing={1} sx={{ alignItems: rest.fullWidth ? "stretch" : "flex-start" }}>
      <ButtonContained colorType={containedColor(colorType)} {...rest}>{children}</ButtonContained>
      {unsupported ? (
        <Typography variant="caption" color="text.secondary">
          Contained supports primary and secondary only, so the theme color is used.
        </Typography>
      ) : null}
    </Stack>
  );
}

/** JSX shown under "Show code", built from the current controls. */
function sourceFor(args: PlaygroundArgs): string {
  const tag = args.variant === "outlined" ? "ButtonOutlined" : "ButtonContained";
  const colorType = args.variant === "outlined" ? args.colorType : containedColor(args.colorType);
  const props = [
    colorType ? `colorType="${colorType}"` : "",
    args.size !== "medium" ? `size="${args.size}"` : "",
    args.disabled ? "disabled" : "",
    args.fullWidth ? "fullWidth" : "",
  ].filter(Boolean);
  const open = props.length > 0 ? `<${tag} ${props.join(" ")}>` : `<${tag}>`;
  return `${open}\n  ${args.children}\n</${tag}>`;
}

const meta = {
  title: "Components/Button/Playground",
  args: {
    variant: "contained",
    colorType: "primary",
    size: "medium",
    disabled: false,
    fullWidth: false,
    children: "Simpan",
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["contained", "outlined"],
      description: "Which button to render: `ButtonContained` or `ButtonOutlined`.",
      table: { type: { summary: '"contained" | "outlined"' }, defaultValue: { summary: "contained" } },
    },
    colorType: {
      control: "select",
      options: ["primary", "secondary", "default", "danger"],
      description: "Brand color. Contained supports `primary` and `secondary`; outlined supports all four.",
      table: { type: { summary: '"primary" | "secondary" | "default" | "danger"' } },
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "MUI button size.",
      table: { defaultValue: { summary: "medium" } },
    },
    disabled: { control: "boolean", description: "Disables the button." },
    fullWidth: { control: "boolean", description: "Stretches the button to the width of its container." },
    children: { control: "text", description: "Button label." },
    onClick: { control: false, description: "Click handler. Calls appear in the Actions panel." },
  },
  render: (args) => <PlaygroundButton {...args} />,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Try both buttons in one place. Use the **Controls** panel to switch the variant, color, size and state, " +
          "watch calls in **Actions**, and replay the click in **Interactions**.",
      },
      source: { transform: (_code: string, context: { args: unknown }) => sourceFor(context.args as PlaygroundArgs) },
    },
    mks: {
      heading: "Button: Playground",
      imports: ["ButtonContained", "ButtonOutlined"],
      sections: [
        {
          title: "Colors per variant",
          markdown: [
            "| Variant | `colorType` |",
            "|---|---|",
            "| `contained` | `primary`, `secondary` |",
            "| `outlined` | `primary`, `secondary`, `default`, `danger` |",
            "",
            "Pick `default` or `danger` with the contained variant and the story falls back to the theme color.",
            "The components themselves reject those values at compile time.",
          ].join("\n"),
        },
      ],
    },
  },
} satisfies Meta<PlaygroundArgs>;

export default meta;
type Story = StoryObj<PlaygroundArgs>;

export const Playground: Story = {
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole("button");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Outlined: Story = {
  args: { variant: "outlined", colorType: "danger", children: "Hapus" },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Hapus" });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
