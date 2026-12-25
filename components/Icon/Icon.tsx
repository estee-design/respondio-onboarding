import {
  IconAddressBook,
  IconBook,
  IconCheck,
  IconChecks,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconCircleCheck,
  IconCircleCheckFilled,
  IconInbox,
  IconInfoCircleFilled,
  IconLink,
  IconMenu2,
  IconMessagesFilled,
  IconMoodSpark,
  IconPhone,
  IconPlayerPlayFilled,
  IconPlus,
  IconPointerFilled,
  IconRefresh,
  IconReportAnalytics,
  IconRobot,
  IconSearch,
  IconSend2,
  IconSitemap,
  IconSparkles,
  IconSpeakerphone,
  IconUser,
  IconUserSquare,
  IconUsers,
  IconX,
} from '@tabler/icons-react';
import styles from './Icon.module.css';

/** Every icon comes from Tabler Icons. Screens use our names, so an icon can change in one place. */
const icons = {
  guide: IconBook,
  inbox: IconInbox,
  contacts: IconAddressBook,
  agent: IconRobot,
  phone: IconPhone,
  broadcast: IconSpeakerphone,
  workflow: IconSitemap,
  reports: IconReportAnalytics,
  ticks: IconChecks,
  link: IconLink,
  people: IconUsers,
  person: IconUser,
  mine: IconUserSquare,
  sparkle: IconSparkles,
  tick: IconCheck,
  'circle-tick': IconCircleCheck,
  'circle-tick-filled': IconCircleCheckFilled,
  play: IconPlayerPlayFilled,
  send: IconSend2,
  close: IconX,
  down: IconChevronDown,
  back: IconChevronLeft,
  next: IconChevronRight,
  info: IconInfoCircleFilled,
  menu: IconMenu2,
  add: IconPlus,
  search: IconSearch,
  pointer: IconPointerFilled,
  ai: IconMoodSpark,
  chats: IconMessagesFilled,
  update: IconRefresh,
};

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];

export interface IconProps {
  name: IconName;
  small?: boolean;
  /** A soft square behind the icon, for lists of features. Purple is for AI. */
  tile?: 'blue' | 'purple';
}

/** Always decorative: the text beside it, or the control around it, carries the name. */
export function Icon({ name, small = false, tile }: IconProps) {
  const Shape = icons[name];
  const icon = <Shape className={`${styles.icon} ${small ? styles.small : ''}`} stroke={1.5} aria-hidden="true" />;
  return tile ? <span className={`${styles.tile} ${styles[tile]}`}>{icon}</span> : icon;
}
