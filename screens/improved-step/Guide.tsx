import { Button, ChannelIcon, ChecklistItem, Icon, type ChannelName, type IconName } from '../../components';
import { AppShell } from '../AppShell';
import styles from '../layout.module.css';

const channels: ChannelName[] = [
  'whatsapp',
  'messenger',
  'tiktok',
  'wechat',
  'instagram',
  'telegram',
  'line',
  'viber',
  'email',
];

const resources: { icon: IconName; name: string; href?: string }[] = [
  { icon: 'watch', name: 'Watch Inbox intro' },
  { icon: 'chat', name: 'Contact support' },
  { icon: 'demo', name: 'Book a demo' },
  { icon: 'help', name: 'Help center', href: 'https://respond.io/help' },
  { icon: 'note', name: 'Video guides' },
];

export interface GuideProps {
  /** True once the practice tasks are finished. */
  practised: boolean;
  connected: boolean;
  /** What the progress bar shows. It starts at the last value people saw, then fills. */
  progress: number;
  onOpenSandbox: () => void;
  onConnect: () => void;
}

/** Respond.io's onboarding guide, with a practice customer added before connecting a channel. */
export function Guide({ practised, connected, progress, onOpenSandbox, onConnect }: GuideProps) {
  const done = Number(practised) + Number(connected);
  return (
    <AppShell current="guide" done={done}>
      <main className={styles.guidePage}>
        <div className={styles.guideTop}>
          <h1 className={styles.title} tabIndex={-1}>
            <span aria-hidden="true">👋 </span>Hello! Let’s get started.
          </h1>
          <div className={styles.progress}>
            <progress value={progress} max={4} aria-label="Steps done" />
            <span>{done} of 4</span>
          </div>
        </div>
        <ol className={styles.list}>
          <ChecklistItem
            step={1}
            status={practised ? 'done' : 'current'}
            title="Answer a practice customer"
            detail="Answer a sample chat and try the main Inbox tools. No phone number or Meta account needed."
            action={
              <Button variant={practised ? 'secondary' : 'primary'} onClick={onOpenSandbox}>
                {practised ? 'Practise again' : 'Open the sandbox'}
              </Button>
            }
            picture={
              <div className={styles.scene}>
                <p>Is the rattan lamp available?</p>
                <p>Yes, we have two left!</p>
                <p>Great, how do I pay?</p>
              </div>
            }
          />
          <ChecklistItem
            step={2}
            status={connected ? 'done' : practised ? 'current' : 'todo'}
            title="Connect Channels to unify messaging and calls"
            detail="Chat and call customers from apps like WhatsApp, Messenger, and TikTok, connected as Channels in one unified inbox."
            action={
              <Button variant={practised && !connected ? 'primary' : 'secondary'} onClick={onConnect}>
                Connect Channel
              </Button>
            }
            picture={
              <div className={styles.orbit}>
                <span className={styles.orbitCentre}>
                  <Icon name="ticks" />
                </span>
                {channels.map((name) => (
                  <span key={name} className={styles.orbitItem}>
                    <ChannelIcon name={name} />
                  </span>
                ))}
              </div>
            }
          />
          <ChecklistItem
            step={3}
            title="Learn how Lifecycle helps turn potential buyers into customers"
            detail="Give each chat a stage, from New Lead to Customer, so you know who to follow up. You try this in the sandbox."
          />
          <ChecklistItem
            step={4}
            title="Set up AI Agents to lighten your team’s workload"
            detail="An AI Agent can greet customers and pass the chat to your team."
          />
        </ol>
        <section className={styles.resources} aria-labelledby="resources-heading">
          <h2 id="resources-heading" className={styles.title}>
            Resources
          </h2>
          <ul>
            {resources.map(({ icon, name, href }) => (
              <li key={name}>
                <Icon name={icon} />
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer">
                    {name}
                  </a>
                ) : (
                  name
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </AppShell>
  );
}
