import { useEffect, useRef } from 'react';
import { Button, Icon, type IconName } from '../../components';
import styles from '../layout.module.css';

const features: { icon: IconName; name: string }[] = [
  { icon: 'agent', name: 'AI Agent' },
  { icon: 'broadcast', name: 'Broadcasts' },
  { icon: 'link', name: 'Integrations' },
  { icon: 'workflow', name: 'Workflows' },
  { icon: 'people', name: 'Team Inbox' },
  { icon: 'reports', name: 'Reports' },
];

/** The first thing a new user sees today. Explore now opens the practice Inbox straight away, not the checklist behind it. */
export function Welcome({ onOpenSandbox, onClose }: { onOpenSandbox: () => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  // The browser keeps focus inside, closes on Escape and hides the page behind from screen readers.
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.welcome}
      aria-labelledby="welcome-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <header className={styles.welcomeBar}>
        <h1 id="welcome-title" className={styles.heading} tabIndex={-1} autoFocus>
          Welcome to Respond.io! <span aria-hidden="true">🎉</span>
        </h1>
        <Button variant="quiet" aria-label="Close" onClick={onClose}>
          <span className={styles.ink}>
            <Icon name="close" />
          </span>
        </Button>
      </header>
      <div className={styles.welcomeBody}>
        <div className={styles.section}>
          <div className={styles.intro}>
            <h2 className={styles.title}>Enjoy 7 days of full access to the Growth plan!</h2>
            <p className={styles.lead}>See how Respond.io helps your team grow.</p>
          </div>
          <h3 className={styles.heading}>Try these features:</h3>
          <ul className={styles.features}>
            {features.map(({ icon, name }) => (
              <li key={name} className={styles.feature}>
                <span className={styles.featureIcon}>
                  <Icon name={icon} />
                </span>
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.video} aria-hidden="true">
          <span className={styles.play}>
            <Icon name="play" />
          </span>
        </div>
      </div>
      <footer className={styles.welcomeActions}>
        <p className={styles.welcomeNote}>New here? Answer a practice customer first. No channel needed.</p>
        <Button onClick={onClose}>Onboarding checklist</Button>
        <Button variant="primary" onClick={onOpenSandbox}>
          Explore now
        </Button>
      </footer>
    </dialog>
  );
}
