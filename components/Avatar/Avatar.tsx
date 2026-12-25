import type { ReactNode } from 'react';
import styles from './Avatar.module.css';

export interface AvatarProps {
  /** One or two letters. Without them the circle is grey, for a placeholder. */
  initials?: string;
  /** A small mark on the circle, such as the channel a chat came from. */
  badge?: ReactNode;
  /** `small` for lists, `medium` for a chat. */
  size?: 'small' | 'medium';
}

/** Always decorative: the name beside it says who it is. */
export function Avatar({ initials, badge, size = 'small' }: AvatarProps) {
  return (
    <span className={`${styles.avatar} ${styles[size]} ${initials ? '' : styles.empty}`} aria-hidden="true">
      {initials}
      {badge && <span className={styles.badge}>{badge}</span>}
    </span>
  );
}
