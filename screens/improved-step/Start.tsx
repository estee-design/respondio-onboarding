import { Button, ChecklistItem } from '../../components';
import styles from './layout.module.css';

/** The screen before: one clear thing to do, and an honest view of what follows. */
export function Start({ onOpenSandbox }: { onOpenSandbox: () => void }) {
  return (
    <>
      <header className={styles.bar}>
        <p className={styles.brand}>respond.io</p>
      </header>
      <main className={styles.page}>
        <div className={styles.intro}>
          <h1 className={styles.title} tabIndex={-1}>
            Try the Inbox before you set anything up
          </h1>
          <p className={styles.lead}>Answer a practice customer and see if it suits your day.</p>
        </div>
        <ol className={styles.list}>
          <ChecklistItem
            step={1}
            status="current"
            title="Answer a practice customer"
            detail="Three quick tasks. No sign-up, phone number or Meta account."
            action={
              <Button variant="primary" onClick={onOpenSandbox}>
                Open the sandbox
              </Button>
            }
          />
          <ChecklistItem step={2} title="Start your free trial" detail="Only if you like what you see." />
          <ChecklistItem
            step={3}
            title="Connect your real channels"
            detail="Do it yourself or hand it to someone on your team."
          />
        </ol>
      </main>
    </>
  );
}
