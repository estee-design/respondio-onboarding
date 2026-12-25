import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button, Icon } from '../../components';
import styles from '../layout.module.css';

export interface HeaderMenuProps {
  /** What the menu changes, for screen readers. */
  name: string;
  /** The current choice, shown on the button. */
  value: ReactNode;
  icon?: 'next' | 'down';
  /** `end` lines the menu up with the right edge of the button. */
  align?: 'start' | 'end';
  onToggle: (open: boolean) => void;
  /** What the menu holds. `close` shuts it, for example once an option is chosen. */
  children: (close: () => void) => ReactNode;
}

/** A button that opens a small panel, such as a short list of OptionCards. */
export function HeaderMenu({ name, value, icon, align = 'start', onToggle, children }: HeaderMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const toggle = (next: boolean) => {
    setOpen(next);
    onToggle(next);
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
      className={styles.menuRoot}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) close();
      }}
    >
      <Button aria-expanded={open} onClick={() => toggle(!open)}>
        <span className={styles.menuName}>{name}: </span>
        {value}
        {icon && <Icon name={icon} small />}
      </Button>
      {/* Always here so that it can fade out. While closed, nobody can see, press or reach it. */}
      <div
        className={`${styles.menu} ${align === 'end' ? styles.menuEnd : ''} ${open ? styles.menuOpen : ''}`}
        role="group"
        aria-label={name}
      >
        {children(close)}
      </div>
    </div>
  );
}
