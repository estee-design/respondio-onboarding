import type { ReactNode } from 'react';
import { ChannelIcon, Icon, channelNames, iconNames } from '../../components';
import styles from './tokens.module.css';

const List = ({ items }: { items: { name: string; icon: ReactNode }[] }) => (
  <ul className={styles.tokens}>
    {items.map(({ name, icon }) => (
      <li key={name} className={styles.token}>
        {icon}
        <code>{name}</code>
      </li>
    ))}
  </ul>
);

/** The names come from the components, so this page cannot fall out of date. */
export const Icons = () => <List items={iconNames.map((name) => ({ name, icon: <Icon name={name} /> }))} />;

export const Tiles = () => (
  <List
    items={[
      { name: 'blue', icon: <Icon name="agent" tile="blue" /> },
      { name: 'purple', icon: <Icon name="chats" tile="purple" /> },
    ]}
  />
);

export const ChannelIcons = () => (
  <List
    items={channelNames.map((name) => ({
      name,
      icon: (
        <span className={styles.logo}>
          <ChannelIcon name={name} />
        </span>
      ),
    }))}
  />
);
