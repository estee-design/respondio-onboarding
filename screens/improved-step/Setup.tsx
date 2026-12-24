import { useState } from 'react';
import { Button, OptionCard } from '../../components';
import styles from './layout.module.css';

const needs = [
  'A phone number that can receive a text or call and is not in use on WhatsApp',
  'Admin access to your business in Meta Business Suite, or time to create one',
  'A public business website',
];

const message = `Hi! Please connect our WhatsApp to respond.io. You will need:\n${needs
  .map((need) => `- ${need}`)
  .join('\n')}\nPlease do not delete our current WhatsApp account. Check with me first.`;

/** The screen after: the owner decides who does the setup, and sees what it takes before it starts. */
export function Setup({ onBack }: { onBack: () => void }) {
  const [who, setWho] = useState<'team' | 'me' | null>(null);
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied('copied');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <>
      <header className={styles.bar}>
        <p className={styles.brand}>respond.io</p>
        <Button variant="quiet" onClick={onBack}>
          Back to the sandbox
        </Button>
      </header>
      <main className={styles.page}>
        <div className={styles.intro}>
          <h1 className={styles.title} tabIndex={-1}>
            Who will connect WhatsApp?
          </h1>
          <p className={styles.lead}>It takes some business details, so you can hand it over.</p>
        </div>

        <div className={styles.options} role="group" aria-label="Who will connect WhatsApp?">
          <OptionCard
            title="Someone on my team"
            detail="Send them what they need. You keep using the sandbox."
            selected={who === 'team'}
            onSelect={() => setWho('team')}
          />
          <OptionCard
            title="I will do it"
            detail="Check what you need first."
            selected={who === 'me'}
            onSelect={() => setWho('me')}
          />
        </div>

        {who && (
          <section className={styles.section} aria-labelledby="needs-heading">
            <h2 id="needs-heading" className={styles.heading}>
              {who === 'team' ? 'What they will need' : 'What you will need'}
            </h2>
            <ul className={styles.needs}>
              {needs.map((need) => (
                <li key={need}>{need}</li>
              ))}
            </ul>
            <div className={styles.actions}>
              {who === 'team' ? (
                <Button variant="primary" onClick={copy}>
                  {copied === 'copied' ? 'Copied' : 'Copy setup message'}
                </Button>
              ) : (
                <Button variant="primary" disabled>
                  Connect WhatsApp
                </Button>
              )}
              <p className={styles.hint} role="status">
                {who === 'me' && 'This opens the next screen, which is built in Task 3.'}
                {who === 'team' && copied === 'copied' && 'Paste it into a chat or email to your teammate.'}
                {who === 'team' && copied === 'failed' && 'Copying was blocked by your browser. Select the list above instead.'}
              </p>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
