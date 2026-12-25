import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style'> {
  /** What pressing the button does, starting with a verb. */
  children: ReactNode;
  /**
   * `primary` for the one main action on a screen, `secondary` for the rest, `quiet` for low-priority actions,
   * `ai` only for setting up AI, `link` for an action that reads as part of the text.
   */
  variant?: 'primary' | 'secondary' | 'quiet' | 'ai' | 'link';
  /** Makes a square button for a single Icon. Always give it an `aria-label`. */
  iconOnly?: boolean;
  /** `quiet` only: light words for a dark surface, such as a guide. */
  onDark?: boolean;
  /** Shows a spinner and blocks presses while something is in progress. */
  loading?: boolean;
}

export function Button({
  children,
  variant = 'secondary',
  iconOnly = false,
  onDark = false,
  loading = false,
  disabled = false,
  type = 'button',
  onClick,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={`${styles.button} ${styles[variant]} ${iconOnly ? styles.iconOnly : ''} ${onDark ? styles.onDark : ''}`}
      disabled={disabled}
      // Not `disabled` while loading: that would drop keyboard focus.
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={(event) => {
        if (loading) event.preventDefault();
        else onClick?.(event);
      }}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {children}
    </button>
  );
}
