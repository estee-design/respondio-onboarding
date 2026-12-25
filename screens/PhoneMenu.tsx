import { useEffect, useRef, useState } from 'react';
import { Button, Icon } from '../components';
import { areas, guideSteps, type Area } from './AppShell';
import styles from './layout.module.css';

/** The side menu on phones: a button that opens the same areas over the whole screen. */
export function PhoneMenu({ current, done, plain }: { current: Area; done: number; /** No outline, for a button that stands alone beside a title. */ plain?: boolean }) {
  const variant = plain ? 'quiet' : 'secondary';
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => dialog.current?.close();

  // The side menu is back on wider screens, for example after turning a phone.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 44.01rem)');
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  return (
    <div className={styles.phoneMenu}>
      <Button
        variant={variant}
        aria-label="Menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          // The browser keeps focus inside, closes on Escape and returns focus to this button.
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <Icon name="menu" />
      </Button>
      <dialog ref={dialog} className={styles.menuPage} aria-label="Menu" onClose={() => setOpen(false)}>
        <div className={styles.menuTop}>
          <Button variant={variant} aria-label="Close menu" onClick={close}>
            <Icon name="close" />
          </Button>
        </div>
        <nav aria-label="Product areas">
          {areas.map(({ area, icon, name, href }) => (
            <a
              key={area}
              href={href}
              className={`${styles.menuItem} ${area === current ? styles.menuCurrent : ''}`}
              aria-current={area === current ? 'page' : undefined}
              onClick={close}
            >
              <Icon name={icon} />
              {name}
              {area === 'guide' && (
                <span className={styles.menuNote}>
                  {done} of {guideSteps}
                </span>
              )}
            </a>
          ))}
        </nav>
      </dialog>
    </div>
  );
}
