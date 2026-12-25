import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChannelIcon, Conversation, Menu, OptionCard, type ConversationProps } from '../components';
import { stages, team } from '../screens/improved-step/sampleChats';
import styles from './stories.module.css';

/** Keeps the messages, as a real screen would, so replies appear when they are sent. */
function LiveConversation(args: ConversationProps) {
  const [sent, setSent] = useState<string[]>([]);
  const replies = sent.map((text, index) => ({ id: `r${index}`, from: 'team' as const, text, time: 'Now' }));
  return (
    <Conversation
      {...args}
      messages={[...args.messages, ...replies]}
      suggestedReply={sent.length ? undefined : args.suggestedReply}
      onSend={(text) => setSent([...sent, text])}
    />
  );
}

/**
 * **Use it for** showing one chat with a customer and letting the user reply.
 *
 * **Do not use it for** notes, comments or help chat.
 */
const meta = {
  title: 'Messaging/Conversation',
  component: Conversation,
  args: {
    contactName: 'Aisha Rahman',
    channel: 'WhatsApp',
    channelIcon: <ChannelIcon name="whatsapp" />,
    note: 'Practice chat',
    suggestedReply: 'Hi Aisha! Yes, we have two left. Shall I reserve them for you?',
    messages: [
      { id: '1', from: 'customer', text: 'Hi! Is the rattan lamp still available?', time: '10:23' },
      { id: '2', from: 'customer', text: 'I need two before Saturday.', time: '10:24' },
    ],
  },
  argTypes: { channelIcon: { control: false }, controls: { control: false }, guide: { control: false }, messages: { control: false } },
  render: (args) => (
    <div className={styles.frame}>
      <LiveConversation {...args} />
    </div>
  ),
} satisfies Meta<typeof Conversation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

/** Use the suggested reply or write one, then send it. */
export const WaitingForReply: Story = { name: 'Waiting for a reply' };

/** The pointer is over the reply box. */
export const ReplyBoxHover: Story = { name: 'Reply box hover', parameters: { pseudo: { hover: ['form'] } } };

/** The reply box is selected, ready to type. */
export const ReplyBoxFocus: Story = { name: 'Reply box focus', parameters: { pseudo: { focusWithin: ['form'] } } };

/** A CoachMark can point at the reply box. */
export const WithGuide: Story = {
  name: 'With a guide',
  args: {
    guide: {
      open: true,
      placement: 'top-end',
      step: 1,
      total: 4,
      title: 'Welcome to your Inbox\u00a0🚀',
      text: 'Aisha is waiting. Use a suggested reply, then press Send. This is practice, so no real person gets it.',
      onNext: () => {},
      onSkip: () => {},
    },
  },
};

/** Menus for this chat: its stage and who takes care of it. They go under the name on phones. */
export const WithControls: Story = {
  name: 'With controls',
  args: {
    controls: (
      <>
        <Menu name="Lifecycle stage" value="🆕 New Lead" icon="next">
          {(close) => stages.map(({ name, emoji }) => <OptionCard key={name} size="compact" title={`${emoji} ${name}`} onSelect={close} />)}
        </Menu>
        <Menu name="Assigned to" value="Unassigned" icon="down">
          {(close) => team.map(({ name, role, initials }) => <OptionCard key={name} size="compact" title={name} detail={role} initials={initials} onSelect={close} />)}
        </Menu>
      </>
    ),
  },
};

/** On phones a back arrow leads to the chat list. Wider screens show the list beside the chat, so it is hidden there. */
export const WithBack: Story = { name: 'With a back arrow', args: { onBack: () => {} } };

/** The customer is writing back. */
export const CustomerTyping: Story = {
  name: 'Customer typing',
  args: {
    typing: true,
    suggestedReply: undefined,
    messages: [...meta.args.messages, { id: '3', from: 'team', text: 'Yes, we have two left.', time: 'Now' }],
  },
};

/** Events in the chat, such as a new stage or assignee. */
export const WithEvents: Story = {
  name: 'With events',
  args: {
    suggestedReply: undefined,
    messages: [...meta.args.messages, { id: '3', from: 'system', text: 'Lifecycle Stage Hot Lead added', time: 'Now' }],
  },
};
