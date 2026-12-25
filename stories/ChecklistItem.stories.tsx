import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ChecklistItem } from '../components';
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
    detail: 'Three quick tasks. No phone number needed.',
    status: 'current',
    size: 'regular',
  },
  argTypes: { action: { control: false } },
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

/** Done, current and not started. Only the current step has a button. */
export const Regular: Story = {
  render: () => (
    <ol className={styles.list}>
      <ChecklistItem step={1} status="done" title="Create your account" />
      <ChecklistItem
        step={2}
        status="current"
        title="Answer a practice customer"
        detail="Three quick tasks. No phone number needed."
        action={<Button variant="primary">Open the sandbox</Button>}
      />
      <ChecklistItem step={3} title="Connect your real channels" detail="When you are ready." />
    </ol>
  ),
};

/** A one-line progress row: done, current and not started. Keep titles to three words or fewer. */
export const Compact: Story = {
  render: () => (
    <ol className={styles.row}>
      <ChecklistItem size="compact" step={1} status="done" title="Reply" />
      <ChecklistItem size="compact" step={2} status="current" title="Label" />
      <ChecklistItem size="compact" step={3} title="Assign" />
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
          {['Reply', 'Label', 'Assign'].map((title, index) => (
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
