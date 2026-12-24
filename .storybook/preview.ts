import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/inter';
import '../tokens/tokens.css';
import '../components/base.css';
import './docs.css';
import { DocsPage } from './DocsPage';
import { theme } from './theme';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    a11y: { test: 'error' },
    docs: { page: DocsPage, theme },
  },
};

export default preview;
