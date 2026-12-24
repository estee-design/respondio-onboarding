import type { ReactNode } from 'react';
import { ChannelIcon, Icon } from '../components';
import styles from './layout.module.css';

/** The frame around every screen that connects WhatsApp: the channel on the left, the steps on the right. */
export function ChannelPage({ children }: { children: ReactNode }) {
  return (
    <div className={styles.channelPage}>
      <aside className={styles.channelInfo} aria-label="About this channel">
        <span className={styles.channelMark}>
          <ChannelIcon name="whatsapp" plain />
        </span>
        <p className={styles.channelName}>WhatsApp Business Platform (API)</p>
        <p className={styles.lead}>
          Connect WhatsApp Business API via Facebook to enable seamless customer engagement and support.
        </p>
        <p className={styles.channelMore}>Additional Resources</p>
        <a href="https://respond.io/help/whatsapp/whatsapp-coexistence" target="_blank" rel="noreferrer">
          Keep using the WhatsApp Business app
        </a>
      </aside>
      <div className={styles.channelSteps}>
        <aside className={styles.help} aria-label="Help">
          <span className={styles.accent}>
            <Icon name="info" />
          </span>
          <p className={styles.text}>
            Need help connecting WhatsApp?{' '}
            <a href="https://respond.io/help" target="_blank" rel="noreferrer">
              Visit the Help Center
            </a>
          </p>
        </aside>
        {children}
      </div>
    </div>
  );
}
