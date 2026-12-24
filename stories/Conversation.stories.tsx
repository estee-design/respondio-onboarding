import type { Meta, StoryObj } from '@storybook/react-vite';
import { Conversation } from '../components';

const meta = {
  title: 'Components/Conversation',
  component: Conversation,
  args: {
    contactName: 'Aisha Rahman',
    channel: 'WhatsApp',
    note: 'Practice chat',
    suggestedReply: 'Hi Aisha! Yes, we have two left. Shall I reserve them for you?',
    messages: [
      { id: '1', from: 'customer', text: 'Hi! Is the rattan lamp still available?', time: '10:23' },
      { id: '2', from: 'customer', text: 'I need two before Saturday.', time: '10:24' },
    ],
  },
} satisfies Meta<typeof Conversation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WaitingForReply: Story = {};
export const WithGuide: Story = {
  args: {
    guide: { open: true, step: 1, total: 3, title: 'Reply here', text: 'Every channel arrives in this one place.' },
  },
};
export const CustomerTyping: Story = {
  args: {
    typing: true,
    suggestedReply: undefined,
    messages: [...meta.args.messages, { id: '3', from: 'team', text: 'Yes, we have two left.', time: 'Now' }],
  },
};
export const Empty: Story = { args: { messages: [], suggestedReply: undefined } };
export const Disabled: Story = { args: { disabled: true } };
