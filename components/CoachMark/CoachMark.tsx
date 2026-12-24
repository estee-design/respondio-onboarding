import { useEffect, useId, useRef, type ReactNode } from 'react';
import styles from './CoachMark.module.css';

export interface CoachMarkProps {
  /** The control being explained. The guide points at it. */
  children: ReactNode;
  /** Shows or hides the guide. The control stays usable either way. */
  open: boolean;
  /** What to do, starting with a verb. */
  title: string;
  /** Why it helps, in one short sentence. */
  text?: string;
  /** Position in the guide, for example 1 of 3. */
  step?: number;
  total?: number;
  /**
   * Side of the control the guide sits on. `bottom-end` lines up with its right edge.
   * On narrow screens `left` moves above the control.
   */
  placement?: 'top' | 'left' | 'bottom' | 'bottom-end';
}

export function CoachMark({ children, open, title, text, step, total, placement = 'top' }: CoachMarkProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
  }, [open]);

  const below = placement.startsWith('bottom');
  const side = below ? `${styles.bottom} ${placement === 'bottom-end' ? styles.end : ''}` : styles[placement];

  return (
    <div ref={root} className={`${styles.root} ${open ? styles.open : ''} ${below ? styles.over : ''}`}>
      <div role="group" aria-describedby={open ? id : undefined} className={styles.target}>
        {children}
      </div>
      <div className={`${styles.live} ${side}`} aria-live="polite">
        {open && (
          <div id={id} className={styles.guide}>
            {step && total && (
              <p className={styles.step}>
                {step} of {total}
              </p>
            )}
            <p className={styles.title}>{title}</p>
            {text && <p className={styles.text}>{text}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
