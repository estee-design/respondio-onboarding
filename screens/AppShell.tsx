import type { ReactNode } from 'react';
import { Icon, type IconName } from '../components';
import styles from './layout.module.css';
import { PhoneMenu } from './PhoneMenu';

export type Area = 'guide' | 'inbox';

/** Respond.io's four steps, and the practice customer before them. */
export const guideSteps = 5;

export const areas: { area: Area; icon: IconName; name: string; href: string }[] = [
  { area: 'guide', icon: 'guide', name: 'Onboarding guide', href: '#guide' },
  { area: 'inbox', icon: 'inbox', name: 'Inbox', href: '#inbox' },
];

/** Parts of the real product that this prototype shows but does not build. They cannot be pressed or focused. */
export const ShowOnly = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={className ?? styles.showOnly} inert aria-hidden="true">
    {children}
  </div>
);

export interface AppShellProps {
  current: Area;
  onConnect: () => void;
  /** A bar above the screen. On phones it holds the menu button, so the frame does not add its own bar. */
  banner?: ReactNode;
  /** How many of the guide's steps are done. */
  done: number;
  children: ReactNode;
}

/** The frame of the real product, with only the areas that open in this prototype. */
export function AppShell({ current, onConnect, banner, done, children }: AppShellProps) {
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
              {area === 'guide' && <progress className={styles.miniProgress} value={done} max={guideSteps} aria-hidden="true" />}
            </a>
          );
        })}
        <button type="button" className={styles.area} aria-label="Connect channel" title="Connect channel" onClick={onConnect}>
          <Icon name="link" />
        </button>
      </nav>
      <div className={styles.content}>
        {banner ?? (
          <div className={styles.phoneBar}>
            <PhoneMenu current={current} done={done} onConnect={onConnect} />
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
