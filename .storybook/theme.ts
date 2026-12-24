import { create } from 'storybook/theming';

// Storybook's own frame cannot read tokens.css, so these repeat its values.
export const theme = create({
  base: 'light',
  brandTitle: 'Onboarding components',
  brandUrl: '/',
  brandTarget: '_blank',
  fontBase: "'Inter Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  colorPrimary: '#1a62e6',
  colorSecondary: '#1a62e6',
  appBg: '#ffffff',
  appContentBg: '#f4f6fa',
  appPreviewBg: '#f4f6fa',
  appBorderColor: '#d8dee8',
  textColor: '#1b1f27',
  textMutedColor: '#566073',
  barBg: '#ffffff',
  barTextColor: '#566073',
  barSelectedColor: '#1a62e6',
  barHoverColor: '#1a62e6',
});
