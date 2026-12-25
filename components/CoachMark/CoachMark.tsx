import { useEffect, useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import styles from './CoachMark.module.css';

export interface CoachMarkProps {
  /** The control being explained. The guide points at it, and it always stays usable. */
  children: ReactNode;
  /** Shows or hides the guide. */
  open: boolean;
  /** What to do, starting with a verb. */
  title: string;
  /** Why it helps, in one short sentence. */
  text?: string;
  /** Position in the guide, for example 1 of 3. */
  step?: number;
  total?: number;
  /**
   * Side of the control the guide sits on. The `-end` ones line up with its right edge.
   * On narrow screens `left` moves above the control.
   */
  placement?: 'top' | 'top-end' | 'left' | 'bottom' | 'bottom-end';
  /** Dims the rest of the page and blocks it. Always give `onSkip` too, so people can leave. */
  spotlight?: boolean;
  /** Hides the guide's text for now, for example while a menu of the control is open. The page stays dimmed. */
  quiet?: boolean;
  /** Each of these adds its button. Next also shows the position, and says "Got it!" on the last step. */
  onBack?: () => void;
  onNext?: () => void;
  /** Ends the guide. With `spotlight`, Escape does the same. */
  onSkip?: () => void;
}

/** Turns off everything on the page except this element, for the mouse, keyboard and screen readers. */
const blockOthers = (element: HTMLElement) => {
  const blocked: HTMLElement[] = [];
  for (let node = element; node !== document.body && node.parentElement; node = node.parentElement) {
    for (const other of node.parentElement.children) {
      if (other === node || !(other instanceof HTMLElement) || other.inert) continue;
      other.inert = true;
      blocked.push(other);
    }
  }
  return () => blocked.forEach((other) => (other.inert = false));
};

export function CoachMark({
  children,
  open,
  title,
  text,
  step,
  total,
  placement = 'top',
  spotlight = false,
  quiet = false,
  onBack,
  onNext,
  onSkip,
}: CoachMarkProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const guide = useRef<HTMLDivElement>(null);

  const live = useRef<HTMLDivElement>(null);
  const below = placement.startsWith('bottom');
  const shown = open && !quiet;

  // A guide below a control can be wider than the space beside it, so move it back onto the screen.
  useLayoutEffect(() => {
    const box = live.current;
    if (!shown || !below || !box) return;
    const fit = () => {
      box.style.removeProperty('--shift');
      const { left, right } = box.getBoundingClientRect();
      const page = document.documentElement.clientWidth;
      const margin = 12;
      const shift = Math.max(margin - left, Math.min(0, page - margin - right));
      box.style.setProperty('--shift', `${shift}px`);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [shown, below]);

  useEffect(() => {
    if (!open) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
  }, [open]);

  useEffect(() => {
    if (!open || !spotlight || !root.current) return;
    const unblock = blockOthers(root.current);
    // Start at the guide, so a screen reader reads it and Tab goes on to its buttons.
    guide.current?.focus({ preventScroll: true });
    return unblock;
  }, [open, spotlight]);

  const [edge, end] = placement.split('-');
  const side = `${styles[edge]} ${end ? styles.end : ''}`;
  const position = step && total ? `${step}/${total}` : undefined;

  return (
    <div
      ref={root}
      className={`${styles.root} ${open ? styles.open : ''} ${open && spotlight ? styles.lit : ''} ${below ? styles.over : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && spotlight && shown) onSkip?.();
      }}
    >
      {spotlight && <div className={styles.dim} aria-hidden="true" />}
      <div role="group" aria-describedby={shown ? id : undefined} className={styles.target}>
        {children}
      </div>
      {/* A spotlight guide takes focus, so it does not need to announce itself too. */}
      <div ref={live} className={`${styles.live} ${side}`} aria-live={spotlight ? undefined : 'polite'}>
        {shown && (
          <div ref={guide} className={styles.guide} role="group" aria-labelledby={id} tabIndex={-1}>
            <div id={id}>
              {step && total && !onNext && (
                <p className={styles.step}>
                  {step} of {total}
                </p>
              )}
              <p className={styles.title}>{title}</p>
              {text && <p className={styles.text}>{text}</p>}
            </div>
            {(onBack || onNext || onSkip) && (
              <div className={styles.actions}>
                {onSkip && (
                  <span className={styles.skip}>
                    <Button variant="quiet" onClick={onSkip}>
                      Skip
                    </Button>
                  </span>
                )}
                {onBack && (
                  <span className={styles.back}>
                    <Button variant="quiet" onClick={onBack}>
                      Back
                    </Button>
                  </span>
                )}
                {onNext && (
                  <Button variant="primary" onClick={onNext}>
                    {step && step === total ? 'Got it!' : 'Next'} {position && `(${position})`}
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
