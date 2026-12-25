import type { ReactElement } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Icon } from '../components';
import { State, States } from './States';
import styles from './stories.module.css';

/**
 * **Use it for** an action: open, save, send, go back.
 *
 * **Do not use it for** choosing one of several options. Use OptionCard.
 */
const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'Explore now', variant: 'primary', loading: false, disabled: false },
  argTypes: { children: { control: 'text' }, disabled: { description: 'Say nearby why it is off.', control: 'boolean' } },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const looks = (button: () => ReactElement) => (
  <>
    <State name="Default">{button()}</State>
    <State name="Hover" look="hover">
      {button()}
    </State>
    <State name="Pressed" look="active">
      {button()}
    </State>
    <State name="Focus" look="focus-visible">
      {button()}
    </State>
  </>
);

export const TryIt: Story = { name: 'Try it' };

/** The one main action on a screen. Loading keeps focus and blocks presses. */
export const Primary: Story = {
  render: () => (
    <States>
      {looks(() => (
        <Button variant="primary">Explore now</Button>
      ))}
      <State name="Loading">
        <Button variant="primary" loading>
          Connecting
        </Button>
      </State>
      <State name="Disabled">
        <Button variant="primary" disabled>
          Invite
        </Button>
      </State>
    </States>
  ),
};

/** Every other action that matters. */
export const Secondary: Story = {
  render: () => (
    <States>
      {looks(() => (
        <Button>Onboarding checklist</Button>
      ))}
    </States>
  ),
};

/** Respond.io's purple, only for setting up AI. White on it is 3.8:1, below the 4.5:1 that small text needs. Kept to match Respond.io. */
export const Ai: Story = {
  name: 'AI',
  render: () => (
    <States>
      {looks(() => (
        <Button variant="ai">
          <Icon name="ai" />
          Set up AI Agent
        </Button>
      ))}
    </States>
  ),
};

/** Low-priority actions. */
export const Quiet: Story = {
  render: () => (
    <States>
      {looks(() => (
        <Button variant="quiet">
          <Icon name="sparkle" small />
          Use a suggested reply
        </Button>
      ))}
    </States>
  ),
};

/** On a dark surface: Skip and Back in a guide, and the pop-up after it. */
export const QuietOnDark: Story = {
  name: 'Quiet, on dark',
  render: () => (
    <div className={styles.dark}>
      <States>
        {looks(() => (
          <Button variant="quiet" onDark>
            Skip
          </Button>
        ))}
        <State name="Icon only">
          <Button variant="quiet" onDark iconOnly aria-label="Close">
            <Icon name="close" />
          </Button>
        </State>
      </States>
    </div>
  ),
};

/** For an action that reads as part of the text. */
export const Link: Story = {
  render: () => (
    <States>
      {looks(() => (
        <Button variant="link">Configure Workspace Users</Button>
      ))}
    </States>
  ),
};

/** Always square, and it always has an `aria-label`. Quiet ones are dark, so closing something never looks like the main action. */
export const IconOnly: Story = {
  name: 'Icon only',
  render: () => (
    <States>
        {looks(() => (
          <Button variant="quiet" iconOnly aria-label="Close">
            <Icon name="close" />
          </Button>
        ))}
        <State name="Secondary">
          <Button iconOnly aria-label="Contact details">
            <Icon name="contacts" />
          </Button>
        </State>
    </States>
  ),
};

/** An icon can sit before or after the words. */
export const WithIcon: Story = {
  name: 'With an icon',
  render: () => (
    <States>
      <State name="Before the words">
        <Button>
          <Icon name="play" small />
          Show guide
        </Button>
      </State>
      <State name="After the words">
        <Button variant="primary">
          Send
          <Icon name="send" small />
        </Button>
      </State>
    </States>
  ),
};
