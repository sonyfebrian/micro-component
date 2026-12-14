import { addons } from "storybook/manager-api";

// Show the top-level groups (Introduction, Foundations, Components) as section headings.
addons.setConfig({
  sidebar: { showRoots: true },
});
