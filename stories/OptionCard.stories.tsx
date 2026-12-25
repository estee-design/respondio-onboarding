import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChannelIcon, Icon, OptionCard, Tag } from '../components';
import { State, States } from './States';

/**
 * **Use it for** choosing one thing from a short list.
 *
 * **Do not use it for** starting an action (use Button) or choosing several things at once.
 */
const meta = {
  title: 'Choices/OptionCard',
  component: OptionCard,
  args: { title: 'A number that is not on WhatsApp', detail: 'It must be able to receive a text or call.', selected: false, size: 'regular' },
} satisfies Meta<typeof OptionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

/** For a question on a page. Used on the second screen. */
export const Regular: Story = {
  render: () => (
    <States wide>
      <State name="Default">
        <OptionCard title="A number that is not on WhatsApp" detail="It must be able to receive a text or call." />
      </State>
      <State name="Hover" look="hover">
        <OptionCard title="A number that is not on WhatsApp" detail="It must be able to receive a text or call." />
      </State>
      <State name="Pressed" look="active">
        <OptionCard title="A number that is not on WhatsApp" detail="It must be able to receive a text or call." />
      </State>
      <State name="Focus" look="focus-visible">
        <OptionCard title="A number that is not on WhatsApp" detail="It must be able to receive a text or call." />
      </State>
      <State name="Selected">
        <OptionCard title="A number that is not on WhatsApp" detail="It must be able to receive a text or call." selected />
      </State>
    </States>
  ),
};

/** For choices in a Menu and for the list of chats. */
export const Compact: Story = {
  render: () => (
    <States wide>
      <State name="Default">
        <OptionCard size="compact" title="🔥 Hot Lead" />
      </State>
      <State name="Hover" look="hover">
        <OptionCard size="compact" title="🔥 Hot Lead" />
      </State>
      <State name="Selected">
        <OptionCard size="compact" title="🔥 Hot Lead" selected />
      </State>
      <State name="Teammate">
        <OptionCard size="compact" title="Farid" detail="Sales" initials="F" />
      </State>
      <State name="Chat, selected">
        <OptionCard
          size="compact"
          title="Aisha Rahman"
          detail="Hi! Is the rattan lamp available?"
          initials="AR"
          badge={<ChannelIcon name="whatsapp" />}
          meta="10:24 AM"
          footer={
            <>
              <Tag tone="white" emoji="🆕">
                New Lead
              </Tag>
              Unassigned
            </>
          }
          selected
        />
      </State>
    </States>
  ),
};

/** One-line rows that filter a list, such as the folders of the Inbox. */
export const Row: Story = {
  render: () => (
    <States wide>
      <State name="Default">
        <OptionCard size="row" icon={<Icon name="mine" />} title="Mine" />
      </State>
      <State name="Hover" look="hover">
        <OptionCard size="row" icon={<Icon name="mine" />} title="Mine" />
      </State>
      <State name="Selected, with a count">
        <OptionCard size="row" icon={<Icon name="inbox" />} title="All" meta="1" selected />
      </State>
      <State name="With an emoji">
        <OptionCard size="row" icon="🔥" title="Hot Lead" />
      </State>
    </States>
  ),
};
