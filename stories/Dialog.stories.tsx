import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Dialog, NavItem, type DialogProps } from '../components';
import { ConnectPrompt } from '../screens/improved-step/ConnectPrompt';
import { Welcome } from '../screens/improved-step/Welcome';

/**
 * **Use it for** a short stop before people go on, and for the menu on phones. It covers the page, keeps focus inside and closes with Escape.
 *
 * **Do not use it for** messages that need no answer (use Toast). The sizes and colours are our own choice.
 */
const meta = {
  title: 'Supporting parts/Dialog',
  component: Dialog,
  args: { title: 'Welcome to Respond.io!', children: null, onClose: () => {} },
  argTypes: { children: { control: false }, actions: { control: false }, picture: { control: false }, onClose: { control: false } },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A Dialog is open for as long as it is on the page, so each example starts with a button. */
function Opener({ name, children }: { name: string; children: (close: () => void) => DialogProps['children'] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{name}</Button>
      {open && children(() => setOpen(false))}
    </>
  );
}

/** The welcome pop-up, the first thing people see. */
export const Light: Story = {
  render: () => <Opener name="Open the welcome pop-up">{(close) => <Welcome onOpenSandbox={close} onClose={close} />}</Opener>,
};

/** The pop-up after the guide. It looks like the guide, with a picture on top. */
export const Dark: Story = {
  render: () => <Opener name="Open the pop-up after the guide">{(close) => <ConnectPrompt onConnect={close} onClose={close} />}</Opener>,
};

/** The menu on phones. It fills the screen. */
export const Page: Story = {
  render: () => (
    <Opener name="Open the menu">
      {(close) => (
        <Dialog look="page" title="Menu" closeLabel="Close menu" onClose={close}>
          <nav aria-label="Product areas">
            <NavItem size="row" href="#guide" icon="guide" name="Onboarding guide" onClick={close}>
              1 of 5
            </NavItem>
            <NavItem size="row" href="#inbox" icon="inbox" name="Inbox" current onClick={close} />
          </nav>
        </Dialog>
      )}
    </Opener>
  ),
};
