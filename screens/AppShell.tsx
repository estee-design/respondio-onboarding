import type { ReactNode } from 'react';
import { Icon, type IconName } from '../components';
import styles from './layout.module.css';

export type Area = 'guide' | 'inbox';

const areas: { area: Area; icon: IconName; name: string; href: string }[] = [
  { area: 'guide', icon: 'guide', name: 'Onboarding guide', href: '#guide' },
  { area: 'inbox', icon: 'inbox', name: 'Inbox', href: '#sandbox' },
];

/** Parts of the real product that this prototype shows but does not build. They cannot be pressed or focused. */
export const ShowOnly = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={className ?? styles.showOnly} inert aria-hidden="true">
    {children}
  </div>
);

export interface AppShellProps {
  /** Leave out on screens that belong to neither area. */
  current?: Area;
  /** A bar above the screen. */
  banner?: ReactNode;
  /** How many of the guide's steps are done. */
  done: number;
  children: ReactNode;
}

/** The frame of the real product, with only the areas that open in this prototype. */
export function AppShell({ current, banner, done, children }: AppShellProps) {
  return (
    <div className={styles.app}>
      <nav className={styles.rail} aria-label="Product areas">
        {areas.map(({ area, icon, name, href }) => {
          const active = area === current;
          return (
            <a
              key={area}
              href={href}
              className={`${styles.area} ${area === 'guide' ? styles.guideArea : ''} ${active ? styles.activeArea : ''}`}
              aria-label={name}
              title={name}
              aria-current={active ? 'page' : undefined}
            >
              <Icon name={icon} />
              {area === 'guide' && <progress className={styles.miniProgress} value={done} max={4} aria-hidden="true" />}
            </a>
          );
        })}
      </nav>
      <div className={styles.content}>
        {banner}
        {children}
      </div>
    </div>
  );
}
