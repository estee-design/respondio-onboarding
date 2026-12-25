import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './NavItem.module.css';

export interface NavItemProps {
  href: string;
  icon: IconName;
  name: string;
  /** True for the area people are in. */
  current?: boolean;
  /** `icon` for the side menu, where the name shows on hover. `row` for the menu on phones. */
  size?: 'icon' | 'row';
  /** Purple instead of black, for the onboarding guide. `icon` size only. */
  accent?: boolean;
  /** Progress: a ProgressBar under the icon, or a short text at the end of the row. */
  children?: ReactNode;
  onClick?: () => void;
}

export function NavItem({ href, icon, name, current = false, size = 'icon', accent = false, children, onClick }: NavItemProps) {
  const row = size === 'row';
  return (
    <a
      href={href}
      className={`${styles.item} ${styles[size]} ${accent ? styles.accent : ''}`}
      aria-label={row ? undefined : name}
      title={row ? undefined : name}
      aria-current={current ? 'page' : undefined}
      onClick={onClick}
    >
      <Icon name={icon} />
      {row && name}
      {row && children ? <span className={styles.note}>{children}</span> : children}
    </a>
  );
}
