/** A titled block of Markdown on a component's Docs page. */
export interface MksDocsSection {
  title: string;
  markdown: string;
}

/** Read by MksDocsPage from `parameters.mks` in a story file's default export. */
export interface MksDocsParameters {
  /** Replaces the page heading, which is otherwise the last segment of the story title. */
  heading?: string;
  /** Names shown in the "Import" snippet, e.g. ["ButtonContained"]. */
  imports?: string[];
  /** Extra sections rendered between the preview and the props table. */
  sections?: MksDocsSection[];
  /** Hide the props table, for components without props of their own. */
  hideProps?: boolean;
}

declare module "@storybook/react-vite" {
  interface Parameters {
    mks?: MksDocsParameters;
  }
}
