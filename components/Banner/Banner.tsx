import type { ReactNode, Ref } from 'react';
import { Button } from '../Button/Button';
import { Icon, type IconName } from '../Icon/Icon';
import styles from './Banner.module.css';

export interface BannerProps {
  icon: IconName;
  /** The page's title. It is read aloud when it changes. */
  title: string;
  titleRef?: Ref<HTMLHeadingElement>;
  /** The one action. On phones the whole bar is the button, and its name is only read aloud. */
  action: string;
  onAction: () => void;
  /** More buttons before the action. Phones leave them out. */
  extra?: ReactNode;
  /** Stays on phones, on top of the bar. For the menu button. */
  menu?: ReactNode;
}

/** The bar above the practice Inbox. */
export function Banner({ icon, title, titleRef, action, onAction, extra, menu }: BannerProps) {
  return (
    <header className={styles.banner}>
      <div className={styles.text} aria-live="polite">
        <Icon name={icon} />
        <h1 ref={titleRef} className={styles.title} tabIndex={-1}>
          {title}
        </h1>
        <span className={styles.arrow}>
          <Icon name="next" small />
        </span>
      </div>
      {/* Only one of the two shows, so there is one Connect channel at every size. */}
      <button type="button" className={styles.cover} aria-label={action} onClick={onAction} />
      <div className={styles.actions}>
        {extra}
        <Button variant="primary" onClick={onAction}>
          {action}
        </Button>
      </div>
      {menu}
    </header>
  );
}
