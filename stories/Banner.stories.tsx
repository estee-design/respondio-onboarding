import type { Meta, StoryObj } from '@storybook/react-vite';
import { Banner, Button, Icon } from '../components';

/**
 * **Use it for** the title of the practice Inbox and the one action that matters there.
 *
 * On phones the whole bar is the button, so only the menu button shows. Make this page narrow to see it.
 */
const meta = {
  title: 'Supporting parts/Banner',
  component: Banner,
  args: {
    icon: 'info',
    title: 'Connect your channel now to unlock more features',
    action: 'Connect channel',
    onAction: () => {},
  },
  argTypes: { extra: { control: false }, menu: { control: false }, titleRef: { control: false } },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

/** After someone leaves the guide. */
export const WithExtra: Story = {
  name: 'With Show guide',
  args: {
    extra: (
      <Button>
        <Icon name="play" small />
        Show guide
      </Button>
    ),
  },
};

/** After all four tasks. */
export const Finished: Story = {
  args: { icon: 'circle-tick', title: 'Well done! Connect your channel now to unlock more features' },
};
