import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Icon, type ButtonProps } from '../components';
import { State, States } from './States';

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

const allStates = (variant: ButtonProps['variant'], label: string, loadingLabel: string) => (
  <States>
    <State name="Default">
      <Button variant={variant}>{label}</Button>
    </State>
    <State name="Hover" look="hover">
      <Button variant={variant}>{label}</Button>
    </State>
    <State name="Pressed" look="active">
      <Button variant={variant}>{label}</Button>
    </State>
    <State name="Focus" look="focus-visible">
      <Button variant={variant}>{label}</Button>
    </State>
    <State name="Loading">
      <Button variant={variant} loading>
        {loadingLabel}
      </Button>
    </State>
    <State name="Disabled">
      <Button variant={variant} disabled>
        {label}
      </Button>
    </State>
  </States>
);

export const TryIt: Story = { name: 'Try it' };

/** The one main action on a screen. */
export const Primary: Story = { render: () => allStates('primary', 'Explore now', 'Opening') };

/** Every other action that matters. */
export const Secondary: Story = { render: () => allStates('secondary', 'Copy this list', 'Copying') };

/** Respond.io's purple, only for setting up AI. White on it is 3.8:1, below the 4.5:1 that small text needs. Kept to match Respond.io. */
export const Ai: Story = { name: 'AI', render: () => allStates('ai', 'Set up AI Agent', 'Loading') };

/** Low-priority actions, such as Back or Leave. */
export const Quiet: Story = { render: () => allStates('quiet', 'Back', 'Loading') };

/** An icon can sit before or after the words. A button with only an icon needs an `aria-label`. */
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
      <State name="Icon only">
        <Button aria-label="Contact details">
          <Icon name="contacts" />
        </Button>
      </State>
    </States>
  ),
};
