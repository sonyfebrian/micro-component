import { CssBaseline, ThemeProvider } from "@mui/material";
import type { Preview } from "@storybook/react-vite";
import { createMksTheme } from "../src/index.js";
import { MksDocsPage } from "./MksDocsPage.js";
import "./mks-docs.js";

// The same theme mks_webapp builds in src/utils/theme/Theme.jsx. The webapp never
// switches to dark mode, so the preview is light only.
const theme = createMksTheme();

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    docs: { page: MksDocsPage },
    options: {
      storySort: {
        order: [
          "Introduction",
          "Foundations",
          ["Colors", "Typography", "Shadow", "Radius", "Spacing"],
          "Components",
          [
            "Accordion",
            ["Default", "Filter"],
            "Alert",
            "Button",
            ["Playground", "Default", "Contained", "Outlined", "Text", "Loading", "Icon", "Icon button"],
            "Card",
            ["Default", "With header", "Without header", "Form section", "Blue header", "Notification"],
            "Checkbox",
            "Switch",
            "Table",
            ["BaseDatatable", "AccordionDatatable", "Pagination actions"],
            "Typography",
            "Utility",
          ],
        ],
      },
    },
    controls: { expanded: true },
    backgrounds: { disable: true },
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div style={{ minWidth: "min(100%, 320px)", padding: "32px" }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};

export default preview;
