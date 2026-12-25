import { Controls, Description, Heading, Primary, Stories, Title } from '@storybook/addon-docs/blocks';

/** Variants first, because most people come to look. The options to change come last. */
export const DocsPage = () => (
  <>
    <Title />
    <Description />
    <Stories title="Variants and states" includePrimary={false} />
    <Heading>Try it</Heading>
    <Primary />
    <div className="options-table">
      <Controls />
    </div>
  </>
);
