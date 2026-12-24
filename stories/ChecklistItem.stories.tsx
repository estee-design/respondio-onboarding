import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ChecklistItem } from '../components';

const meta = {
  title: 'Components/ChecklistItem',
  component: ChecklistItem,
  args: { step: 1, title: 'Answer a practice customer', detail: 'Three quick tasks. No phone number needed.' },
  decorators: [(Story) => <ol>{Story()}</ol>],
} satisfies Meta<typeof ChecklistItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NotStarted: Story = {};
export const Current: Story = {
  args: { status: 'current', action: <Button variant="primary">Open the sandbox</Button> },
};
export const Done: Story = { args: { status: 'done' } };
export const Compact: Story = { args: { size: 'compact', title: 'Reply to a customer' } };
export const CompactCurrent: Story = { args: { size: 'compact', title: 'Reply to a customer', status: 'current' } };
export const CompactDone: Story = { args: { size: 'compact', title: 'Reply to a customer', status: 'done' } };
