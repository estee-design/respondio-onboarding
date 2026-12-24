import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/inter';
import '../tokens/tokens.css';
import '../components/base.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: { layout: 'padded', a11y: { test: 'error' } },
};

export default preview;
