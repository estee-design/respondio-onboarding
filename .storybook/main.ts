import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', 'storybook-addon-pseudo-states'],
  framework: '@storybook/react-vite',
  storySorts: [
    {
      order: [
        'Introduction',
        'Actions',
        'Choices',
        'Progress and guidance',
        'Messaging',
        'Second screen',
        'Foundations',
        ['Colours', 'Type'],
      ],
    },
  ],
  core: { disableTelemetry: true },
};

export default config;
