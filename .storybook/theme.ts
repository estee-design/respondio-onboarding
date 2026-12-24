import { create } from 'storybook/theming';

// Storybook's own frame cannot read tokens.css, so these repeat its values.
export const theme = create({
  base: 'light',
  brandTitle: 'Onboarding components',
  brandUrl: '/',
  brandTarget: '_blank',
  fontBase: "'Inter Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  colorPrimary: 'hsl(218, 100%, 55%)',
  colorSecondary: 'hsl(218, 100%, 55%)',
  appBg: '#ffffff',
  appContentBg: '#f9fafb',
  appPreviewBg: '#f9fafb',
  appBorderColor: 'hsla(214, 13%, 24%, 0.16)',
  textColor: 'hsl(210, 13%, 18%)',
  textMutedColor: 'hsl(213, 13%, 44%)',
  barBg: '#ffffff',
  barTextColor: 'hsl(213, 13%, 44%)',
  barSelectedColor: 'hsl(218, 100%, 55%)',
  barHoverColor: 'hsl(218, 100%, 55%)',
});
