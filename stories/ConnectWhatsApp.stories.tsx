import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChannelPage } from '../screens/ChannelPage';
import { ConnectWhatsApp } from '../screens/second-screen/ConnectWhatsApp';

/**
 * **Not part of the prototype.** It is the second screen that the components were tested on, so it stays here as proof.
 *
 * A full screen made only from the components in this library. An AI tool built it from the component instructions,
 * then it was corrected. Back and "Open the Inbox" start it again.
 */
const meta = {
  title: 'Second screen/Connect WhatsApp',
  component: ConnectWhatsApp,
  parameters: { layout: 'fullscreen' },
  args: { connected: false, from: 'inbox', onBack: () => {}, onConnected: () => {}, onDone: () => {} },
  render: function Screen(args) {
    const [run, setRun] = useState(0);
    const restart = () => setRun((now) => now + 1);
    return (
      <ChannelPage>
        <ConnectWhatsApp key={run} {...args} onBack={restart} onDone={restart} />
      </ChannelPage>
    );
  },
} satisfies Meta<typeof ConnectWhatsApp>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Choose a number, get the details ready, then log in to Meta. No real account is used. */
export const TryIt: Story = { name: 'Try it' };

export const Connected: Story = { args: { connected: true } };
