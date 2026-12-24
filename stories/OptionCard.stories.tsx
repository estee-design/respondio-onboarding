import type { Meta, StoryObj } from '@storybook/react-vite';
import { OptionCard } from '../components';

const meta = {
  title: 'Components/OptionCard',
  component: OptionCard,
  args: { title: 'Someone on my team', detail: 'Send them what they need.' },
} satisfies Meta<typeof OptionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { parameters: { pseudo: { hover: true } } };
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } };
export const Selected: Story = { args: { selected: true } };
export const Disabled: Story = { args: { disabled: true } };
export const CompactWithInitials: Story = {
  args: { size: 'compact', title: 'Aisha Rahman', detail: 'WhatsApp', initials: 'AR', meta: '10:24' },
};
export const CompactSelected: Story = { args: { ...CompactWithInitials.args, selected: true } };
