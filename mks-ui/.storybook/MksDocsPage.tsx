import {
  ArgTypes,
  Description,
  Heading,
  Markdown,
  Primary,
  Source,
  Stories,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks";
import type { MksDocsParameters } from "./mks-docs.js";

/**
 * Docs page used for every component: title, description, primary preview with code,
 * import snippet, extra sections, props table, then the remaining stories.
 */
export function MksDocsPage() {
  const resolved = useOf("meta", ["meta"]);
  const mks = (resolved.preparedMeta.parameters as { mks?: MksDocsParameters }).mks ?? {};
  const importLine = mks.imports?.length
    ? `import { ${mks.imports.join(", ")} } from "@mks-ui/core";`
    : undefined;

  return (
    <>
      {mks.heading ? <Title>{mks.heading}</Title> : <Title />}
      <Description />
      <Primary />
      {importLine ? (
        <>
          <Heading>Import</Heading>
          <Source code={importLine} language="tsx" />
        </>
      ) : null}
      {mks.sections?.map((section) => (
        <div key={section.title}>
          <Heading>{section.title}</Heading>
          <Markdown>{section.markdown}</Markdown>
        </div>
      ))}
      {mks.hideProps ? null : (
        <>
          <Heading>Props</Heading>
          <ArgTypes />
        </>
      )}
      <Stories title="Stories" includePrimary={false} />
    </>
  );
}
