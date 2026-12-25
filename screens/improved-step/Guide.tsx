import { Button, ChannelIcon, ChecklistItem, Icon, type ChannelName } from '../../components';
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

export interface GuideProps {
  /** True once the practice tasks are finished. */
  practised: boolean;
  connected: boolean;
  /** What people saw last time. The bar and the ticks start there, then catch up. */
  seen: { practised: boolean; connected: boolean };
  onOpenSandbox: () => void;
  /** Opens the practice Inbox from the start again. */
  onPractiseAgain: () => void;
  onConnect: () => void;
}

/** Respond.io's onboarding guide, with a practice customer added before connecting a channel. */
export function Guide({ practised, connected, seen, onOpenSandbox, onPractiseAgain, onConnect }: GuideProps) {
  const done = Number(practised) + Number(connected);
  return (
    <AppShell current="guide" onConnect={connected ? undefined : onConnect} done={done}>
      <main className={styles.guidePage}>
        <div className={styles.guideTop}>
          <h1 className={styles.title} tabIndex={-1}>
            <span aria-hidden="true">👋 </span>Hello! Let’s get started.
          </h1>
          <div className={styles.progress}>
            <progress value={Number(seen.practised) + Number(seen.connected)} max={4} aria-label="Steps done" />
            <span>{done} of 4</span>
          </div>
          {/* Phones have no side menu, so this leads to the other area. */}
          <span className={styles.phoneOnly}>
            <Button onClick={onOpenSandbox}>
              <Icon name="inbox" small />
              Inbox
            </Button>
          </span>
        </div>
        <ol className={styles.list}>
          <ChecklistItem
            step={1}
            status={practised ? 'done' : 'current'}
            ticked={seen.practised}
            title="Answer a practice customer"
            detail="Answer a sample chat and try the main Inbox tools. No phone number or Meta account needed."
            action={
              <Button variant={practised ? 'secondary' : 'primary'} onClick={practised ? onPractiseAgain : onOpenSandbox}>
                {practised && <Icon name="play" small />}
                {practised ? 'Practise again' : 'Explore now'}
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
            ticked={seen.connected}
            title="Connect Channels to unify messaging and calls"
            detail="Chat and call customers from apps like WhatsApp, Messenger, and TikTok, connected as Channels in one unified inbox."
            action={
              !connected && (
                <Button variant={practised ? 'primary' : 'secondary'} onClick={onConnect}>
                  Connect Channel
                </Button>
              )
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
            detail="Give each chat a stage, from New Lead to Customer, so you know who to follow up. You try this in the practice chat."
          />
          <ChecklistItem
            step={4}
            title="Set up AI Agents to lighten your team’s workload"
            detail="An AI Agent can greet customers and pass the chat to your team."
          />
        </ol>
      </main>
    </AppShell>
  );
}
