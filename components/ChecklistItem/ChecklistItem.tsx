import { useId, useState, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import styles from './ChecklistItem.module.css';

export type ChecklistStatus = 'todo' | 'current' | 'done';

export interface ChecklistItemProps {
  /** Position in the list. Compact rows show it until the task is done. */
  step: number;
  /** The task, starting with a verb. */
  title: string;
  /** One short sentence: what it takes or what the user gets. Shown at the regular size only. */
  detail?: string;
  /** `current` for the one task to do now. It starts open. */
  status?: ChecklistStatus;
  /** False keeps a done step's tick grey. Turn it on once the step is on screen, so people see it change. */
  ticked?: boolean;
  /** `compact` for a one-line progress row. */
  size?: 'regular' | 'compact';
  /** Buttons for this task. Shown at the regular size only. */
  action?: ReactNode;
  /** A decorative picture beside the detail. Shown at the regular size on wide screens only. */
  picture?: ReactNode;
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
  ticked = status === 'done',
  size = 'regular',
  action,
  picture,
}: ChecklistItemProps) {
  const id = useId();
  const [open, setOpen] = useState(status === 'current');
  // Only a step that finishes while on screen gets motion, not one that was already done.
  const [firstTicked] = useState(ticked);
  const finished = ticked && !firstTicked ? styles.finished : '';
  const name = (
    <>
      {title}
      <span className={styles.status}> ({statusText[status]})</span>
    </>
  );
  const look = `${styles.item} ${styles[status]} ${styles[size]}`;
  const current = status === 'current' ? 'step' : undefined;

  if (size === 'compact') {
    return (
      <li className={look} aria-current={current}>
        <span className={styles.number} aria-hidden="true">
          {status === 'done' ? (
            <span className={finished}>
              <Icon name="tick" small />
            </span>
          ) : (
            step
          )}
        </span>
        <span className={styles.title}>{name}</span>
      </li>
    );
  }

  const row = (
    <>
      <span className={`${styles.marker} ${ticked ? styles.ticked : ''} ${finished}`}>
        <Icon name={ticked ? 'circle-tick-filled' : 'circle-tick'} />
      </span>
      <span className={styles.title}>{name}</span>
    </>
  );
  if (!detail && !action) {
    return (
      <li className={look} aria-current={current}>
        <p className={styles.row}>{row}</p>
      </li>
    );
  }
  return (
    <li className={look} aria-current={current}>
      <button type="button" className={styles.row} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {row}
        <span className={`${styles.arrow} ${open ? styles.arrowOpen : ''}`}>
          <Icon name="down" />
        </span>
      </button>
      <div id={id} className={`${styles.expand} ${open ? styles.expanded : ''}`}>
        <div className={styles.clip}>
          <div className={styles.panel}>
            <div className={styles.body}>
              {detail && <p className={styles.detail}>{detail}</p>}
              {action && <div className={styles.action}>{action}</div>}
            </div>
            {picture && (
              <div className={styles.picture} aria-hidden="true">
                {picture}
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
