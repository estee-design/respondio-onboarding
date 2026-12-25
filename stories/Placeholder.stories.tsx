import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChannelIcon, Placeholder } from '../components';
import { State, States } from './States';

/** **Use it for** something the real product has but the practice does not need, so the screen still looks familiar and one thing asks for attention. */
const meta = {
  title: 'Supporting parts/Placeholder',
  component: Placeholder,
  args: { kind: 'chat' },
  argTypes: { badge: { control: false } },
} satisfies Meta<typeof Placeholder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  name: 'Every kind',
  render: () => (
    <States wide>
      <State name="Chat, with the logo of its channel">
        <Placeholder kind="chat" badge={<ChannelIcon name="instagram" />} />
      </State>
      <State name="Folder">
        <Placeholder kind="folder" />
      </State>
      <State name="Tool">
        <Placeholder kind="tool" />
      </State>
    </States>
  ),
};
