import type { ReactNode } from 'react';
import styles from './Tag.module.css';

export interface TagProps {
  children: ReactNode;
  /** Decorative, before the words. */
  emoji?: string;
  /** `grey` on a white page, `white` on a coloured row. */
  tone?: 'grey' | 'white';
}

/** A short label, such as the stage of a chat. It cannot be pressed. */
export function Tag({ children, emoji, tone = 'grey' }: TagProps) {
  return (
    <span className={`${styles.tag} ${styles[tone]}`}>
      {emoji && <span aria-hidden="true">{emoji}</span>}
      {children}
    </span>
  );
}
