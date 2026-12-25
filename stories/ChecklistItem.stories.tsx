import { useState } from 'react';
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
    step: 2,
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
      <ChecklistItem step={1} status="done" title="Create your account" />
      <ChecklistItem
        step={2}
        status="current"
        title="Answer a practice customer"
        detail="Answer a sample chat and try the main Inbox tools. No phone number or Meta account needed."
        action={<Button variant="primary">Explore now</Button>}
      />
      <ChecklistItem step={3} title="Connect your real channels" detail="When you are ready." />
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

/** Finished steps stay open to people who want to go back. */
export const DoneWithAction: Story = {
  name: 'Done, with an action',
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
    </ol>
  ),
};

/** A one-line progress row: done, current and not started. Keep titles to three words or fewer. */
export const Compact: Story = {
  render: () => (
    <ol className={styles.row}>
      <ChecklistItem size="compact" step={1} status="done" title="Choose a number" />
      <ChecklistItem size="compact" step={2} status="current" title="Get details ready" />
      <ChecklistItem size="compact" step={3} title="Log in to Meta" />
    </ol>
  ),
};

/** A finished step gets its tick, and the next one turns blue. */
export const FinishAStep: Story = {
  name: 'Finish a step',
  render: () => {
    const [done, setDone] = useState(0);
    return (
      <div className={styles.states}>
        <ol className={styles.row}>
          {['Choose a number', 'Get details ready', 'Log in to Meta'].map((title, index) => (
            <ChecklistItem
              key={title}
              size="compact"
              step={index + 1}
              title={title}
              status={index < done ? 'done' : index === done ? 'current' : 'todo'}
            />
          ))}
        </ol>
        <Button onClick={() => setDone(done === 3 ? 0 : done + 1)}>{done === 3 ? 'Start again' : 'Finish this step'}</Button>
      </div>
    );
  },
};
