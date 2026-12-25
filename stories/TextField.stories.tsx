import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from '../components';
import { State, States } from './States';

/**
 * **Use it for** one line of text in a form.
 *
 * Check it when people submit, not while they type. The error says what to do.
 */
const meta = {
  title: 'Supporting parts/TextField',
  component: TextField,
  args: { label: 'Email Address', placeholder: 'Email', type: 'email' },
  argTypes: { error: { control: 'text' }, placeholder: { control: 'text' } },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TryIt: Story = { name: 'Try it' };

const email = { label: 'Email Address', placeholder: 'Email', type: 'email' } as const;

export const All: Story = {
  name: 'Every state',
  render: () => (
    <States wide>
      <State name="Default">
        <TextField {...email} />
      </State>
      <State name="Filled in">
        <TextField {...email} defaultValue="name@company.com" />
      </State>
      <State name="Error">
        <TextField {...email} defaultValue="name@company" error="Enter a full email address, like name@company.com" />
      </State>
    </States>
  ),
};

export const Hover: Story = { parameters: { pseudo: { hover: ['input'] } } };

export const Focus: Story = { parameters: { pseudo: { focusVisible: ['input'] } } };
