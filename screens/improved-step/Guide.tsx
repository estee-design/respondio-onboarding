import { Button, ChecklistItem } from '../../components';
import { AppShell } from '../AppShell';
import styles from '../layout.module.css';

export interface GuideProps {
  /** True once the practice tasks are finished. */
  practised: boolean;
  onOpenSandbox: () => void;
  onConnect: () => void;
}

/** Respond.io's onboarding guide, with a practice customer added before connecting a channel. */
export function Guide({ practised, onOpenSandbox, onConnect }: GuideProps) {
  return (
    <AppShell current="guide">
      <header className={styles.banner}>Your Growth Plan trial ends in 7 days.</header>
      <main className={styles.page}>
        <div className={styles.intro}>
          <h1 className={styles.title} tabIndex={-1}>
            <span aria-hidden="true">👋 </span>Hello! Let’s get started.
          </h1>
          <p className={styles.lead}>{practised ? '1 of 4 done' : '0 of 4 done'}</p>
        </div>
        <ol className={styles.list}>
          <ChecklistItem
            step={1}
            status={practised ? 'done' : 'current'}
            title="Answer a practice customer"
            detail="Three quick tasks in the Inbox. No phone number or Meta account needed."
            action={
              <Button variant={practised ? 'secondary' : 'primary'} onClick={onOpenSandbox}>
                {practised ? 'Practise again' : 'Open the sandbox'}
              </Button>
            }
          />
          <ChecklistItem
            step={2}
            status={practised ? 'current' : 'todo'}
            title="Connect Channels to unify messaging and calls"
            detail="Chat with customers from apps like WhatsApp, Messenger and TikTok in one Inbox. Do it yourself or hand it to your team."
            action={
              <Button variant={practised ? 'primary' : 'secondary'} onClick={onConnect}>
                Connect Channel
              </Button>
            }
          />
          <ChecklistItem step={3} title="Learn how Lifecycle helps turn potential buyers into customers" />
          <ChecklistItem step={4} title="Set up AI Agents to lighten your team’s workload" />
        </ol>
      </main>
    </AppShell>
  );
}
