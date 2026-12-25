import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from '../components';
import styles from './stories.module.css';

/**
 * **Use it for** one choice from a short list in a form. Arrow keys, Enter, Escape and the first letter of a choice all work.
 *
 * **Do not use it for** a question that is the point of the screen (use OptionCard). It was drawn after Respond.io's own list.
 */
const meta = {
  title: 'Supporting parts/Select',
  component: Select,
  args: { label: 'Access Level', placeholder: 'Select access level', options: ['Owner', 'Manager', 'Agent'], value: '', onChange: () => {} },
  render: function Live(args) {
    const [value, setValue] = useState(args.value);
    return (
      <div className={`${styles.narrow} ${styles.roomBelow}`}>
        <Select {...args} value={value} onChange={setValue} />
      </div>
    );
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Press it to open the list. */
export const Empty: Story = {};

export const Chosen: Story = { args: { value: 'Manager' } };
