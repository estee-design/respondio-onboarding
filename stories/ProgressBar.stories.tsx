import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from '../components';
import { State, States } from './States';

/** **Use it for** how much of a list is done. Write the numbers beside it. */
const meta = {
  title: 'Supporting parts/ProgressBar',
  component: ProgressBar,
  args: { value: 2, max: 5, label: 'Steps done' },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Change the value to see it fill. */
export const TryIt: Story = { name: 'Try it' };

export const Sizes: Story = {
  render: () => (
    <States>
      <State name="Regular, in the checklist">
        <ProgressBar label="Steps done" value={1} max={5} />
      </State>
      <State name="Small, under an icon">
        <ProgressBar size="small" value={1} max={5} />
      </State>
    </States>
  ),
};
