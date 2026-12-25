import { useState, type ReactNode } from 'react';
import styles from '../layout.module.css';

/** Text that fades in when its value changes, but not when it first appears. */
export function Choice({ value, children = value }: { value: string; children?: ReactNode }) {
  const [last, setLast] = useState(value);
  const [changed, setChanged] = useState(false);
  if (value !== last) {
    setLast(value);
    setChanged(true);
  }
  // The key makes a new element for each value, so the fade starts again.
  return (
    <span key={value} className={`${styles.choice} ${changed ? styles.changed : ''}`}>
      {children}
    </span>
  );
}
