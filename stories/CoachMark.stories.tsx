import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, CoachMark, OptionCard } from '../components';
import styles from './stories.module.css';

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
    step: 2,
    total: 3,
    title: 'Choose Hot Lead',
    text: 'This customer is ready to buy. A label helps you follow up.',
    children: <OptionCard size="compact" title="Hot Lead" />,
  },
  argTypes: { children: { control: false } },
  decorators: [
    (Story, { args }) => <div className={args.placement === 'left' ? styles.roomLeft : args.placement ? styles.roomBelow : styles.roomAbove}>{Story()}</div>,
  ],
} satisfies Meta<typeof CoachMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

/** The usual position. The control works whether the guide is open or closed. */
export const Above: Story = {};

/** For controls at the right edge. On narrow screens it moves above the control. */
export const Left: Story = { args: { placement: 'left' } };

/** For controls at the top of the screen. `bottom-end` lines up with the right edge of the control. */
export const Below: Story = { args: { placement: 'bottom' } };

/** For a single hint that is not part of a series. */
export const TitleOnly: Story = { name: 'Title only', args: { text: undefined, step: undefined, total: undefined } };

/** Only the control shows. */
export const Closed: Story = { args: { open: false } };

/** For a series that people can move through. Leave out Back on the first step. */
export const WithButtons: Story = {
  name: 'With buttons',
  args: { onBack: () => {}, onNext: () => {}, onSkip: () => {} },
};

/** Dims and blocks the rest of the page. The control, Escape and the guide's own buttons still work. */
export const Spotlight: Story = {
  render: () => {
    const steps = ['New Lead', 'Hot Lead', 'Customer'];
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
