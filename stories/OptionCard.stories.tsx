import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChannelIcon, OptionCard } from '../components';
import { State, States } from './States';
import styles from './stories.module.css';

/**
 * **Use it for** choosing one thing from a short list.
 *
 * **Do not use it for** starting an action (use Button) or choosing several things at once.
 */
const meta = {
  title: 'Choices/OptionCard',
  component: OptionCard,
  args: { title: 'Someone on my team', detail: 'Send them what they need.', selected: false, disabled: false, size: 'regular' },
} satisfies Meta<typeof OptionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

/** For a question on a page. */
export const Regular: Story = {
  render: () => (
    <States wide>
      <State name="Default">
        <OptionCard title="Someone on my team" detail="Send them what they need." />
      </State>
      <State name="Hover" look="hover">
        <OptionCard title="Someone on my team" detail="Send them what they need." />
      </State>
      <State name="Pressed" look="active">
        <OptionCard title="Someone on my team" detail="Send them what they need." />
      </State>
      <State name="Focus" look="focus-visible">
        <OptionCard title="Someone on my team" detail="Send them what they need." />
      </State>
      <State name="Selected">
        <OptionCard title="Someone on my team" detail="Send them what they need." selected />
      </State>
      <State name="Disabled">
        <OptionCard title="Someone on my team" detail="Say here why it is off." disabled />
      </State>
    </States>
  ),
};

/** For lists inside a panel, with or without initials and a time. */
export const Compact: Story = {
  render: () => (
    <States wide>
      <State name="Default">
        <OptionCard size="compact" title="Hot Lead" />
      </State>
      <State name="With initials and time">
        <OptionCard size="compact" title="Aisha Rahman" detail="WhatsApp" initials="AR" meta="10:24" />
      </State>
      <State name="Hover" look="hover">
        <OptionCard size="compact" title="Hot Lead" />
      </State>
      <State name="Selected">
        <OptionCard size="compact" title="Hot Lead" selected />
      </State>
      <State name="Chat with badge and footer, selected">
        <OptionCard
          size="compact"
          title="Aisha Rahman"
          detail="Hi! Is the rattan lamp available?"
          initials="AR"
          badge={<ChannelIcon name="whatsapp" />}
          meta="10:24 AM"
          footer="New Lead"
          selected
        />
      </State>
    </States>
  ),
};

function Choice() {
  const [who, setWho] = useState('team');
  return (
    <div className={styles.list} role="group" aria-label="Who will connect WhatsApp?">
      <OptionCard
        title="Someone on my team"
        detail="Send them what they need."
        selected={who === 'team'}
        onSelect={() => setWho('team')}
      />
      <OptionCard
        title="I will do it"
        detail="Check what you need first."
        selected={who === 'me'}
        onSelect={() => setWho('me')}
      />
    </div>
  );
}

/** Cards work together in a labelled group. Select one to see the other clear. */
export const InAGroup: Story = { name: 'In a group', render: () => <Choice /> };
