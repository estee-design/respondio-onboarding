import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../Icon/Icon';
import styles from './Field.module.css';

export interface SelectProps {
  label: string;
  /** Shown while nothing is chosen. It is not one of the choices. */
  placeholder: string;
  options: string[];
  /** Empty until something is chosen. */
  value: string;
  onChange: (value: string) => void;
}

/** A short list in a form. The browser's own list cannot be styled. Focus stays on the field, and arrow keys move the highlight. */
export function Select({ label, placeholder, options, value, onChange }: SelectProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const show = () => {
    setActive(Math.max(options.indexOf(value), 0));
    setOpen(true);
  };
  const choose = (index: number) => {
    onChange(options[index]);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    list.current?.scrollIntoView({ block: 'nearest' });
    const onPress = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPress);
    return () => document.removeEventListener('pointerdown', onPress);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    const { key } = event;
    // Leave browser shortcuts such as Ctrl+A alone.
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (key === 'Tab') {
      setOpen(false);
      return;
    }
    const letter = options.findIndex((option) => option[0].toLowerCase() === key.toLowerCase());
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' ', 'Escape'].includes(key) && letter < 0) return;
    if (key === 'Escape' && !open) return;
    event.preventDefault();
    if (key === 'Escape') setOpen(false);
    else if (!open) {
      show();
      if (letter >= 0) setActive(letter);
    } else if (key === 'Enter' || key === ' ') choose(active);
    else if (key === 'ArrowDown') setActive(Math.min(active + 1, options.length - 1));
    else if (key === 'ArrowUp') setActive(Math.max(active - 1, 0));
    else if (key === 'Home') setActive(0);
    else if (key === 'End') setActive(options.length - 1);
    else setActive(letter);
  };

  return (
    <div ref={root} className={styles.field}>
      <label id={`${id}-label`} htmlFor={id}>
        {label}
      </label>
      <div className={styles.select}>
        <button
          type="button"
          id={id}
          role="combobox"
          className={`${styles.control} ${styles.button}`}
          aria-labelledby={`${id}-label`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open ? `${id}-${active}` : undefined}
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={onKeyDown}
        >
          <span className={value ? undefined : styles.empty}>{value || placeholder}</span>
          <Icon name="down" />
        </button>
        <ul
          ref={list}
          id={`${id}-list`}
          className={styles.list}
          role="listbox"
          aria-labelledby={`${id}-label`}
          hidden={!open}
          // Pressing a choice would take focus off the field.
          onMouseDown={(event) => event.preventDefault()}
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${id}-${index}`}
              role="option"
              aria-selected={option === value}
              className={index === active ? styles.active : undefined}
              onPointerMove={() => setActive(index)}
              onClick={() => choose(index)}
            >
              {option}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
