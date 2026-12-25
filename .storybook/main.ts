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
        'Supporting parts',
        'Foundations',
        ['Colours', 'Type', 'Spacing and corners', 'Icons', 'Shadows'],
        'Second screen',
      ],
    },
  ],
  core: { disableTelemetry: true },
};

export default config;
