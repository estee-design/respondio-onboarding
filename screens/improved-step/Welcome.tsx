import { Button, Dialog, Icon, type IconName } from '../../components';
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
  return (
    <Dialog
      title="Welcome to Respond.io!"
      emoji="🎉"
      actions={
        <>
          <p className={styles.welcomeNote}>New here? Try out our all-in-one Inbox</p>
          <Button onClick={onClose}>Onboarding checklist</Button>
          <Button variant="primary" onClick={onOpenSandbox}>
            Explore now
          </Button>
        </>
      }
      onClose={onClose}
    >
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
                <Icon name={icon} tile="blue" />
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
    </Dialog>
  );
}
