import { useEffect, useRef } from 'react';
import { Button } from '../../components';
import { Icon, type IconName } from '../icons';
import styles from '../layout.module.css';

const features: { icon: IconName; name: string }[] = [
  { icon: 'agent', name: 'AI Agent' },
  { icon: 'broadcast', name: 'Broadcasts' },
  { icon: 'link', name: 'Integrations' },
  { icon: 'workflow', name: 'Workflows' },
  { icon: 'inbox', name: 'Team Inbox' },
  { icon: 'reports', name: 'Reports' },
];

/** The first thing a new user sees today, plus one new action: try the Inbox straight away. */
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
          <Icon name="close" />
        </Button>
      </header>
      <div className={styles.welcomeBody}>
        <div className={styles.section}>
          <div className={styles.intro}>
            <h2 className={styles.title}>Enjoy 7 days of full access to the Growth plan!</h2>
            <p className={styles.lead}>Start by answering a practice customer. No channel needed yet.</p>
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
        <div className={styles.video}>
          <span className={styles.play}>
            <Icon name="play" />
          </span>
          <p className={styles.hint}>Welcome video. It does not play in this prototype.</p>
        </div>
      </div>
      <footer className={styles.welcomeActions}>
        <Button onClick={onClose}>Explore now</Button>
        <Button variant="primary" onClick={onOpenSandbox}>
          Open the sandbox
        </Button>
      </footer>
    </dialog>
  );
}
