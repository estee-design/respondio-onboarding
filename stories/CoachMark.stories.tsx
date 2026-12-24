import type { Meta, StoryObj } from '@storybook/react-vite';
import { CoachMark, OptionCard } from '../components';
import styles from './stories.module.css';

const meta = {
  title: 'Components/CoachMark',
  component: CoachMark,
  args: {
    open: true,
    step: 2,
    total: 3,
    title: 'Choose Hot Lead',
    text: 'This customer is ready to buy. A label helps you follow up.',
    children: <OptionCard size="compact" title="Hot Lead" />,
  },
  decorators: [(Story) => <div className={styles.guideRoom}>{Story()}</div>],
} satisfies Meta<typeof CoachMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Above: Story = {};
export const Left: Story = { args: { placement: 'left' } };
export const TitleOnly: Story = { args: { text: undefined, step: undefined, total: undefined } };
export const Closed: Story = { args: { open: false } };
