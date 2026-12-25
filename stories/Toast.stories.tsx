import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Toast } from '../components';

/**
 * **Use it for** a short answer to something people just pressed. It goes after 5 seconds, and waits while people point at it.
 *
 * **Do not use it for** anything people must read or answer. Its size and place are our own choice.
 */
const meta = {
  title: 'Supporting parts/Toast',
  component: Toast,
  args: { count: 0, text: 'Connecting a channel is not in this prototype.' },
  argTypes: { count: { control: false } },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Pressing again starts the message over. */
export const TryIt: Story = {
  name: 'Try it',
  render: function Live({ text }) {
    const [count, setCount] = useState(0);
    return (
      <>
        <Button variant="primary" onClick={() => setCount(count + 1)}>
          Connect channel
        </Button>
        <Toast count={count} text={text} />
      </>
    );
  },
};
