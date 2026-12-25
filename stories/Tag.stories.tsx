import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tag } from '../components';
import { State, States } from './States';

/** **Use it for** a short label, such as the stage of a chat. **Do not use it for** something people can press. */
const meta = {
  title: 'Supporting parts/Tag',
  component: Tag,
  args: { children: 'New Lead', emoji: '🆕', tone: 'grey' },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

export const Tones: Story = {
  render: () => (
    <States>
      <State name="Grey, in the checklist">
        <Tag emoji="🔥">Hot Lead</Tag>
      </State>
      <State name="White, on a selected chat">
        <Tag tone="white" emoji="🔥">
          Hot Lead
        </Tag>
      </State>
    </States>
  ),
};
