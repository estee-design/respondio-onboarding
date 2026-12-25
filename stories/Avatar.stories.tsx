import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, ChannelIcon } from '../components';
import { State, States } from './States';

/** **Use it for** a person or a chat, beside their name. It is part of OptionCard, Conversation and Placeholder, so screens rarely need it alone. */
const meta = {
  title: 'Supporting parts/Avatar',
  component: Avatar,
  args: { initials: 'AR', size: 'small' },
  argTypes: { badge: { control: false } },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

export const All: Story = {
  name: 'Sizes and channel logo',
  render: () => (
    <States>
      <State name="Small, in a list">
        <Avatar initials="F" />
      </State>
      <State name="With the channel">
        <Avatar initials="AR" badge={<ChannelIcon name="whatsapp" />} />
      </State>
      <State name="Medium, in a chat">
        <Avatar size="medium" initials="A" badge={<ChannelIcon name="whatsapp" />} />
      </State>
      <State name="Placeholder">
        <Avatar badge={<ChannelIcon name="messenger" />} />
      </State>
    </States>
  ),
};
