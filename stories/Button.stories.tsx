import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Start free trial', variant: 'primary' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary', children: 'Try again' } };
export const Quiet: Story = { args: { variant: 'quiet', children: 'Leave' } };
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Loading: Story = { args: { loading: true, children: 'Starting trial' } };
export const Disabled: Story = { args: { disabled: true } };
