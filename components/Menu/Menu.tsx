import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import styles from './Menu.module.css';

export interface MenuProps {
  /** What the menu changes, for screen readers. */
  name: string;
  /** The current choice, shown on the button. A single Icon needs `iconOnly`. */
  value: ReactNode;
  icon?: 'next' | 'down';
  iconOnly?: boolean;
  /** Adds a title row with a close button, for a panel that people read instead of choose from. */
  heading?: string;
  /** `end` lines the menu up with the right edge of the button. */
  align?: 'start' | 'end';
  onToggle?: (open: boolean) => void;
  /** What the menu holds. `close` shuts it, for example once an option is chosen. */
  children: (close: () => void) => ReactNode;
}

/** A button that opens a small panel, such as a short list of OptionCards. */
export function Menu({ name, value, icon, iconOnly, heading, align = 'start', onToggle, children }: MenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const toggle = (next: boolean) => {
    setOpen(next);
    onToggle?.(next);
  };
  const close = () => {
    toggle(false);
    root.current?.querySelector('button')?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) toggle(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  });

  return (
    <div
      ref={root}
      className={styles.root}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) close();
      }}
    >
      <Button iconOnly={iconOnly} aria-expanded={open} onClick={() => toggle(!open)}>
        <span className={styles.name}>{name}: </span>
        {value}
        {icon && <Icon name={icon} small />}
      </Button>
      {/* Always here so that it can fade out. While closed, nobody can see, press or reach it. */}
      <div
        className={`${styles.menu} ${align === 'end' ? styles.end : ''} ${open ? styles.open : ''}`}
        role="group"
        aria-label={name}
      >
        {heading ? (
          <div className={styles.panel}>
            <div className={styles.top}>
              <strong>{heading}</strong>
              <Button variant="quiet" iconOnly aria-label="Close details" onClick={close}>
                <Icon name="close" small />
              </Button>
            </div>
            {children(close)}
          </div>
        ) : (
          children(close)
        )}
      </div>
    </div>
  );
}
