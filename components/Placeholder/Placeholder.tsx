import type { ReactNode } from 'react';
import { Avatar } from '../Avatar/Avatar';
import styles from './Placeholder.module.css';

export interface PlaceholderProps {
  /** What it stands in for. */
  kind: 'chat' | 'folder' | 'tool';
  /** The logo of a channel. `chat` only. */
  badge?: ReactNode;
}

/** A still grey shape for something the real product has and this screen does not need. Hidden from screen readers. */
export function Placeholder({ kind, badge }: PlaceholderProps) {
  return (
    <div className={styles[kind]} aria-hidden="true">
      {kind === 'chat' && <Avatar badge={badge} />}
      {kind !== 'tool' && (
        <span className={styles.text}>
          <span />
          <span />
        </span>
      )}
    </div>
  );
}
