import type { ReactNode } from 'react';
import { Icon, type IconName } from './icons';
import styles from './layout.module.css';

export type Area = 'guide' | 'inbox' | 'settings';

const areas: { icon: IconName; area?: Area; name?: string; href?: string }[] = [
  { icon: 'guide', area: 'guide', name: 'Onboarding guide', href: '#guide' },
  { icon: 'dashboard' },
  { icon: 'inbox', area: 'inbox', name: 'Inbox', href: '#sandbox' },
  { icon: 'contacts' },
  { icon: 'agent' },
  { icon: 'broadcast' },
  { icon: 'workflow' },
  { icon: 'reports' },
  { icon: 'settings', area: 'settings' },
];

/** The frame of the real product. Only the guide and the Inbox open in this prototype. */
export function AppShell({ current, children }: { current: Area; children: ReactNode }) {
  return (
    <div className={styles.app}>
      <nav className={styles.rail} aria-label="Product areas">
        {areas.map(({ icon, area, name, href }) => {
          const active = area === current;
          const look = `${styles.area} ${active ? styles.activeArea : ''}`;
          return href ? (
            <a key={icon} href={href} className={look} aria-label={name} title={name} aria-current={active ? 'page' : undefined}>
              <Icon name={icon} />
            </a>
          ) : (
            <span key={icon} className={look} aria-hidden="true">
              <Icon name={icon} />
            </span>
          );
        })}
      </nav>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
