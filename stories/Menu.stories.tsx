import { useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, Menu, OptionCard } from '../components';
import { stages, team } from '../screens/improved-step/sampleChats';
import styles from './stories.module.css';

/**
 * **Use it for** a short list of OptionCards, or a few details, that open from a button.
 *
 * It closes with Escape or a press outside, and focus goes back to the button. The shadow is our own value, softer than Respond.io's pop-ups.
 */
const meta = {
  title: 'Supporting parts/Menu',
  component: Menu,
  args: { name: 'Lifecycle stage', value: '🆕 New Lead', icon: 'next', children: (): ReactNode => null },
  argTypes: { children: { control: false }, value: { control: false } },
  decorators: [(Story) => <div className={styles.roomBelow}>{Story()}</div>],
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Press the button and choose a stage. */
export const Stages: Story = {
  render: function Stages() {
    const [stage, setStage] = useState(stages[0]);
    return (
      <Menu name="Lifecycle stage" icon="next" value={`${stage.emoji} ${stage.name}`}>
        {(close) =>
          stages.map((item) => (
            <OptionCard
              key={item.name}
              size="compact"
              title={`${item.emoji} ${item.name}`}
              selected={item === stage}
              onSelect={() => {
                setStage(item);
                close();
              }}
            />
          ))
        }
      </Menu>
    );
  },
};

/** With a name, a role and initials for each person. */
export const Teammates: Story = {
  render: function Teammates() {
    const [owner, setOwner] = useState('');
    return (
      <Menu name="Assigned to" icon="down" value={owner || 'Unassigned'}>
        {(close) =>
          team.map(({ name, role, initials }) => (
            <OptionCard
              key={name}
              size="compact"
              title={name}
              detail={role}
              initials={initials}
              selected={name === owner}
              onSelect={() => {
                setOwner(name);
                close();
              }}
            />
          ))
        }
      </Menu>
    );
  },
};

/** Something to read instead of choose from, with a title and a close button. */
export const WithHeading: Story = {
  name: 'With a title',
  args: { name: 'Contact details', heading: 'Contact details', iconOnly: true, icon: undefined, value: <Icon name="contacts" />, children: () => 'Kuala Lumpur' },
};
