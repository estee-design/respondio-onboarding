import type { ReactNode } from 'react';
import styles from './ChecklistItem.module.css';

export type ChecklistStatus = 'todo' | 'current' | 'done';

export interface ChecklistItemProps {
  /** Position in the list, shown until the task is done. */
  step: number;
  /** The task, starting with a verb. */
  title: string;
  /** One short sentence: what it takes or what the user gets. Shown at the regular size only. */
  detail?: string;
  /** `current` for the one task to do now. */
  status?: ChecklistStatus;
  /** `compact` for a one-line progress row. */
  size?: 'regular' | 'compact';
  /** Buttons for this task. Shown at the regular size only. */
  action?: ReactNode;
}

const statusText: Record<ChecklistStatus, string> = {
  todo: 'Not started',
  current: 'Do this now',
  done: 'Done',
};

/** Renders an `li`, so place it inside an `ol`. */
export function ChecklistItem({
  step,
  title,
  detail,
  status = 'todo',
  size = 'regular',
  action,
}: ChecklistItemProps) {
  return (
    <li
      className={`${styles.item} ${styles[status]} ${styles[size]}`}
      aria-current={status === 'current' ? 'step' : undefined}
    >
      <span className={styles.marker} aria-hidden="true">
        {status === 'done' ? (
          <svg viewBox="0 0 16 16" className={styles.tick}>
            <path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          step
        )}
      </span>
      <div className={styles.body}>
        <p className={styles.title}>
          {title}
          <span className={styles.status}> ({statusText[status]})</span>
        </p>
        {size === 'regular' && detail && <p className={styles.detail}>{detail}</p>}
        {size === 'regular' && action && <div className={styles.action}>{action}</div>}
      </div>
    </li>
  );
}
