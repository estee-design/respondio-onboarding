import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavItem, ProgressBar } from '../components';
import { State, States } from './States';

/** **Use it for** moving between the areas of the product: icons in the side menu, rows in the menu on phones. */
const meta = {
  title: 'Supporting parts/NavItem',
  component: NavItem,
  args: { href: '#inbox', icon: 'inbox', name: 'Inbox', current: true, size: 'row' },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof NavItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

const guide = { href: '#guide', icon: 'guide', name: 'Onboarding guide' } as const;
const inbox = { href: '#inbox', icon: 'inbox', name: 'Inbox' } as const;

/** In the side menu. The name shows when the pointer rests on it. */
export const IconSize: Story = {
  name: 'Icon',
  render: () => (
    <States>
      <State name="Default">
        <NavItem {...inbox} />
      </State>
      <State name="Hover" look="hover">
        <NavItem {...inbox} />
      </State>
      <State name="Current">
        <NavItem {...inbox} current />
      </State>
      <State name="Guide, with progress">
        <NavItem {...guide} accent>
          <ProgressBar size="small" value={1} max={5} />
        </NavItem>
      </State>
    </States>
  ),
};

/** In the menu on phones. */
export const Row: Story = {
  render: () => (
    <States wide>
      <State name="Default, with progress">
        <NavItem {...guide} size="row">
          1 of 5
        </NavItem>
      </State>
      <State name="Current">
        <NavItem {...inbox} size="row" current />
      </State>
    </States>
  ),
};
