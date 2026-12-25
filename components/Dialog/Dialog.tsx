import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import styles from './Dialog.module.css';

export interface DialogProps {
  /** `light` for a large window, `dark` for a short message after the guide, `page` fills a phone screen, for a menu. */
  look?: 'light' | 'dark' | 'page';
  /** Shown as the heading. In the `page` look it is only read aloud. */
  title: string;
  /** Decorative, after the title. */
  emoji?: string;
  /** A decorative picture above the title. `dark` only. */
  picture?: ReactNode;
  children: ReactNode;
  /** Buttons, with the primary one last. */
  actions?: ReactNode;
  closeLabel?: string;
  /** `page` only: puts the close button where the menu button was, in a bar or in the page itself. */
  closeAt?: 'bar' | 'page';
  /** Called by the close button and Escape. Take the Dialog off the page here. */
  onClose: () => void;
}

/** Open for as long as it is on the page. Closing returns focus to where it was. */
export function Dialog({
  look = 'light',
  title,
  emoji,
  picture,
  children,
  actions,
  closeLabel = 'Close',
  closeAt = 'bar',
  onClose,
}: DialogProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  // The browser keeps focus inside, closes on Escape and hides the page behind from screen readers.
  // A layout effect, so that it closes while still on the page and focus can go back.
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  const Heading = look === 'light' ? 'h1' : 'h2';
  const heading = (
    <Heading id={`${id}-title`} className={styles.title} tabIndex={-1} autoFocus>
      {title}
      {emoji && <span aria-hidden="true">&nbsp;{emoji}</span>}
    </Heading>
  );
  const close = (
    <Button variant="quiet" iconOnly onDark={look === 'dark'} aria-label={closeLabel} onClick={onClose}>
      <Icon name="close" />
    </Button>
  );

  return (
    <dialog
      ref={dialog}
      className={`${styles.dialog} ${styles[look]}`}
      aria-label={look === 'page' ? title : undefined}
      aria-labelledby={look === 'page' ? undefined : `${id}-title`}
      aria-describedby={look === 'dark' ? `${id}-text` : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {look === 'light' && (
        <header className={styles.top}>
          {heading}
          {close}
        </header>
      )}
      {look === 'page' && <div className={`${styles.pageTop} ${closeAt === 'page' ? styles.inPage : ''}`}>{close}</div>}
      {look === 'dark' ? (
        <>
          {picture && (
            <div className={styles.picture} aria-hidden="true">
              {picture}
            </div>
          )}
          <div className={styles.message}>
            {heading}
            <p id={`${id}-text`} className={styles.text}>
              {children}
            </p>
            <div className={styles.actions}>{actions}</div>
          </div>
          <span className={styles.corner}>{close}</span>
        </>
      ) : (
        <>
          {children}
          {actions && <footer className={styles.actions}>{actions}</footer>}
        </>
      )}
    </dialog>
  );
}
