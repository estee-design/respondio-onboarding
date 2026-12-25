import type { ReactNode } from 'react';
import { NavItem, ProgressBar, type IconName } from '../components';
import styles from './layout.module.css';

export type Area = 'guide' | 'inbox';

/** Respond.io's four steps, and the practice customer before them. */
export const guideSteps = 5;

export const areas: { area: Area; icon: IconName; name: string; href: string }[] = [
  { area: 'guide', icon: 'guide', name: 'Onboarding guide', href: '#guide' },
  { area: 'inbox', icon: 'inbox', name: 'Inbox', href: '#inbox' },
];

export interface AppShellProps {
  current: Area;
  /** A bar above the screen. */
  banner?: ReactNode;
  /** How many of the guide's steps are done. */
  done: number;
  children: ReactNode;
}

/** The frame of the real product, with only the areas that open in this prototype. Phones have no side menu, so each screen puts a PhoneMenu beside its title. */
export function AppShell({ current, banner, done, children }: AppShellProps) {
  return (
    <div className={styles.app}>
      <nav className={styles.rail} aria-label="Product areas">
        {areas.map(({ area, ...item }) => (
          <NavItem key={area} {...item} current={area === current} accent={area === 'guide'}>
            {area === 'guide' && <ProgressBar size="small" value={done} max={guideSteps} />}
          </NavItem>
        ))}
      </nav>
      <div className={`${styles.content} ${banner ? styles.withBanner : ''}`}>
        {banner}
        {children}
      </div>
    </div>
  );
}
