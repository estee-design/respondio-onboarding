import type { ReactNode } from 'react';
import { Icon, type IconName } from '../components';
import styles from './layout.module.css';

export type Area = 'guide' | 'inbox' | 'connect';

const areas: { area: Area; icon: IconName; name: string; href: string }[] = [
  { area: 'guide', icon: 'guide', name: 'Onboarding guide', href: '#guide' },
  { area: 'inbox', icon: 'inbox', name: 'Inbox', href: '#inbox' },
  { area: 'connect', icon: 'link', name: 'Connect channel', href: '#connect' },
];

/** Parts of the real product that this prototype shows but does not build. They cannot be pressed or focused. */
export const ShowOnly = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={className ?? styles.showOnly} inert aria-hidden="true">
    {children}
  </div>
);

export interface AppShellProps {
  current: Area;
  /** True once a channel is connected. The menu then stops offering to connect one. */
  connected: boolean;
  /** A bar above the screen. */
  banner?: ReactNode;
  /** How many of the guide's steps are done. */
  done: number;
  children: ReactNode;
}

/** The frame of the real product, with only the areas that open in this prototype. */
export function AppShell({ current, connected, banner, done, children }: AppShellProps) {
  const shown = areas.filter(({ area }) => area !== 'connect' || !connected || current === 'connect');
  return (
    <div className={styles.app}>
      <nav className={styles.rail} aria-label="Product areas">
        {shown.map(({ area, icon, name, href }) => {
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
