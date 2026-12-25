import { useEffect, useState } from 'react';
import { Button, Dialog, Icon, NavItem } from '../components';
import { areas, guideSteps, type Area } from './AppShell';
import styles from './layout.module.css';

/** The side menu on phones: a button that opens the same areas over the whole screen. */
export function PhoneMenu({ current, done }: { current: Area; done: number }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // The side menu is back on wider screens, for example after turning a phone.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 44.01rem)');
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  return (
    <div className={styles.phoneMenu}>
      <Button variant="quiet" iconOnly aria-label="Menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        <Icon name="menu" />
      </Button>
      {open && (
        <Dialog look="page" title="Menu" closeLabel="Close menu" closeAt={current === 'guide' ? 'page' : 'bar'} onClose={close}>
          <nav aria-label="Product areas">
            {areas.map(({ area, ...item }) => (
              <NavItem key={area} {...item} size="row" current={area === current} onClick={close}>
                {area === 'guide' && `${done} of ${guideSteps}`}
              </NavItem>
            ))}
          </nav>
        </Dialog>
      )}
    </div>
  );
}
