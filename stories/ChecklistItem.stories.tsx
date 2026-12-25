import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ChecklistItem, Icon } from '../components';
import { AgentBenefits, AgentPicture } from '../screens/improved-step/GuideExtras';
import layout from '../screens/layout.module.css';
import styles from './stories.module.css';

/**
 * **Use it for** steps done in order, where people need to see what is finished and what is next.
 *
 * **Do not use it for** choices (use OptionCard) or plain bullet lists.
 */
const meta = {
  title: 'Progress and guidance/ChecklistItem',
  component: ChecklistItem,
  args: {
    step: 1,
    title: 'Answer a practice customer',
    detail: 'Answer a sample chat and try the main Inbox tools. No phone number or Meta account needed.',
    status: 'current',
    size: 'regular',
  },
  argTypes: { children: { control: false }, action: { control: false }, picture: { control: false } },
} satisfies Meta<typeof ChecklistItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = {
  name: 'Try it',
  render: (args) => (
    <ol className={styles.list}>
      <ChecklistItem {...args} />
    </ol>
  ),
};

/** Done, current and not started. The current step has the primary button. */
export const Regular: Story = {
  render: () => (
    <ol className={styles.list}>
      <ChecklistItem
        step={1}
        status="done"
        title="Answer a practice customer"
        detail="Answer a sample chat and try the main Inbox tools. No phone number or Meta account needed."
        action={
          <Button>
            <Icon name="play" small />
            Practise again
          </Button>
        }
      />
      <ChecklistItem
        step={2}
        status="current"
        title="Connect Channels to unify messaging and calls"
        detail="Chat and call customers from apps like WhatsApp, Messenger, and TikTok, connected as Channels in one unified inbox."
        action={<Button variant="primary">Connect Channel</Button>}
      />
      <ChecklistItem
        step={3}
        title="Learn how Lifecycle helps turn potential buyers into customers"
        detail="Track and manage your customers throughout every stage of your sales process."
      />
    </ol>
  ),
};

/** A small decorative picture beside the detail. Narrow screens leave it out. */
export const WithPicture: Story = {
  name: 'With a picture',
  render: () => (
    <ol className={styles.list}>
      <ChecklistItem
        step={1}
        status="current"
        title="Answer a practice customer"
        detail="Answer a sample chat and try the main Inbox tools. No phone number or Meta account needed."
        action={<Button variant="primary">Explore now</Button>}
        picture={
          <div className={layout.scene}>
            <p>Is the rattan lamp available?</p>
            <p>Yes, we have two left!</p>
            <p>Great, how do I pay?</p>
          </div>
        }
      />
    </ol>
  ),
};

/** Content of its own between the title and the buttons, and a wide picture that takes half of the row. */
export const WithContent: Story = {
  name: 'With its own content',
  render: () => (
    <ol className={styles.list}>
      <ChecklistItem
        step={1}
        status="current"
        title="Set up AI Agents to lighten your team’s workload"
        action={
          <Button variant="ai">
            <Icon name="ai" />
            Set up AI Agent
          </Button>
        }
        picture={<AgentPicture />}
        pictureSize="wide"
      >
        <AgentBenefits />
      </ChecklistItem>
    </ol>
  ),
};

/** A one-line progress row, used on the second screen: done, current and not started. Keep titles to three words or fewer. */
export const Compact: Story = {
  render: () => (
    <ol className={styles.row}>
      <ChecklistItem size="compact" step={1} status="done" title="Choose a number" />
      <ChecklistItem size="compact" step={2} status="current" title="Get details ready" />
      <ChecklistItem size="compact" step={3} title="Log in to Meta" />
    </ol>
  ),
};
