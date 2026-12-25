import { useEffect, useState } from 'react';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import styles from './Toast.module.css';

export interface ToastProps {
  /** Goes up each time the message should show. */
  count: number;
  text: string;
}

/** A short message that goes away by itself. It waits while people point at it or have focus in it. */
export function Toast({ count, text }: ToastProps) {
  const [shown, setShown] = useState(false);
  const [held, setHeld] = useState(false);

  // The live region stays on the page, so screen readers announce what appears in it.
  useEffect(() => {
    setHeld(false);
    setShown(count > 0);
  }, [count]);

  useEffect(() => {
    if (!shown || held) return;
    const timer = window.setTimeout(() => setShown(false), 5000);
    return () => window.clearTimeout(timer);
  }, [shown, held, count]);

  return (
    <div className={styles.area} role="status">
      {shown && (
        <div
          key={count}
          className={styles.toast}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <span className={styles.icon}>
            <Icon name="info" />
          </span>
          <p className={styles.text}>{text}</p>
          <Button variant="quiet" iconOnly aria-label="Close message" onClick={() => setShown(false)}>
            <Icon name="close" small />
          </Button>
        </div>
      )}
    </div>
  );
}
