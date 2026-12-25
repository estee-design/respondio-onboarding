import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, CoachMark, OptionCard } from '../components';
import styles from './stories.module.css';

const nothing = () => {};

/**
 * **Use it for** pointing at one real control and saying what to do with it.
 *
 * **Do not use it for** errors, warnings or anything people must read. Never open two at once on a screen.
 */
const meta = {
  title: 'Progress and guidance/CoachMark',
  component: CoachMark,
  args: {
    open: true,
    step: 4,
    total: 4,
    title: 'Never lose track of a lead again\u00a0🧭',
    text: 'Lifecycle stages show who is browsing and who is ready to buy. Aisha wants to buy, so choose Hot Lead.',
    onBack: nothing,
    onNext: nothing,
    onSkip: nothing,
    children: <Button>New Lead</Button>,
  },
  argTypes: { children: { control: false } },
  decorators: [
    (Story, { args }) => (
      <div className={args.placement === 'top-end' ? styles.roomAbove : styles.roomBelow}>
        <div className={args.placement === 'bottom-end' ? styles.atRight : undefined}>{Story()}</div>
      </div>
    ),
  ],
} satisfies Meta<typeof CoachMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

/** The usual position. The last step says "Got it!". */
export const Below: Story = {};

/** Lines up with the right edge of the control, for controls near the right of the screen. */
export const BelowRight: Story = {
  name: 'Below, right edge',
  args: {
    placement: 'bottom-end',
    step: 2,
    title: 'Stay on top of your conversations\u00a0📥',
    text: 'New messages land in Unassigned. Pick a teammate, or take this one yourself.',
    children: <Button>Unassigned</Button>,
  },
};

/** For the reply box at the bottom of the screen. The first step has no Back. On phones the guide takes its own space instead of covering the chat. */
export const Above: Story = {
  args: {
    placement: 'top-end',
    step: 1,
    onBack: undefined,
    title: 'Welcome to your Inbox\u00a0🚀',
    text: 'Aisha is waiting. Use a suggested reply, then press Send. This is practice, so no real person gets it.',
    children: <OptionCard size="compact" title="Aisha Rahman" detail="Hi! Is the rattan lamp available?" />,
  },
};

/** How the prototype uses it: it dims and blocks the rest of the page. The other examples leave that off, so they fit on one page. The control, Escape and the guide's own buttons still work. */
export const Spotlight: Story = {
  render: () => {
    const steps = ['New Lead', 'Hot Lead', 'Payment'];
    const [at, setAt] = useState<number | null>(null);
    return (
      <div className={styles.wideStates}>
        <Button onClick={() => setAt(0)}>Start the guide</Button>
        {steps.map((name, index) => (
          <CoachMark
            key={name}
            open={at === index}
            spotlight
            step={index + 1}
            total={steps.length}
            title={`Choose ${name}`}
            onBack={index > 0 ? () => setAt(index - 1) : undefined}
            onNext={() => setAt(index < steps.length - 1 ? index + 1 : null)}
            onSkip={() => setAt(null)}
          >
            <OptionCard size="compact" title={name} />
          </CoachMark>
        ))}
      </div>
    );
  },
};
