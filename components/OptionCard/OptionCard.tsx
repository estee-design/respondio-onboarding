import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import styles from './OptionCard.module.css';

export interface OptionCardProps {
  title: string;
  /** One line that helps someone choose. */
  detail?: string;
  /** One or two letters shown in a circle, for people and conversations. */
  initials?: string;
  /** A short label on the right, such as a time or "Popular". */
  meta?: string;
  /** A small mark on the circle, such as the channel a chat came from. */
  badge?: ReactNode;
  /** A line under the detail, such as the stage of a chat. Compact size only. */
  footer?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  /** `compact` for lists inside a panel. */
  size?: 'regular' | 'compact';
  onSelect?: () => void;
}

/** One choice in a group. Label the group with `role="group"` and `aria-labelledby`. */
export function OptionCard({
  title,
  detail,
  initials,
  meta,
  badge,
  footer,
  selected = false,
  disabled = false,
  size = 'regular',
  onSelect,
}: OptionCardProps) {
  return (
    <button
      type="button"
      className={`${styles.card} ${styles[size]}`}
      aria-pressed={selected}
      disabled={disabled}
      onClick={onSelect}
    >
      {initials && (
        <span className={styles.initials} aria-hidden="true">
          {initials}
          {badge && <span className={styles.badge}>{badge}</span>}
        </span>
      )}
      {!initials && size === 'regular' && <span className={styles.radio} aria-hidden="true" />}
      <span className={styles.body}>
        <span className={styles.head}>
          <span className={styles.title}>{title}</span>
          {meta && <span className={styles.meta}>{meta}</span>}
        </span>
        {detail && <span className={styles.detail}>{detail}</span>}
        {size === 'compact' && footer && <span className={styles.footer}>{footer}</span>}
      </span>
      {size === 'compact' && selected && !meta && <Icon name="tick" />}
    </button>
  );
}
