import { useState } from 'react';
import { Button, Icon, OptionCard } from '../../components';
import styles from '../layout.module.css';

const needs = [
  'A phone number that is not on WhatsApp, or one that uses the WhatsApp Business app',
  'Admin access to your business in Meta Business Suite, or time to create one',
  'A public business website',
  'Your legal company name and address',
];

const list = needs.map((need) => `- ${need}`).join('\n');

const teamMessage = `Hi! Please connect our WhatsApp to Respond.io. You will need:\n${list}\nPlease do not delete our current WhatsApp account. Check with me first.`;

const ownMessage = `To connect our WhatsApp to Respond.io, I need:\n${list}`;

/** On a phone, open the share sheet: it holds the chats the owner already uses. */
const canShare = () =>
  typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches;

/** The screen after: the owner decides who does the setup, and sees what it takes before it starts. */
export function Setup({ from, onBack, onConnect }: { from: 'guide' | 'inbox'; onBack: () => void; onConnect: () => void }) {
  const [who, setWho] = useState<'team' | 'me' | null>(null);
  const [copied, setCopied] = useState<'idle' | 'copied' | 'shared' | 'failed'>('idle');

  const [sharing] = useState(canShare);
  const message = who === 'me' ? ownMessage : teamMessage;

  const choose = (next: 'team' | 'me') => {
    setWho(next);
    setCopied('idle');
  };

  const send = async () => {
    if (sharing) {
      try {
        await navigator.share({ text: message });
        setCopied('shared');
        return;
      } catch (error) {
        // Closing the share sheet is a choice, not a failure.
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(message);
      setCopied('copied');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <>
      <div className={styles.back}>
        <Button variant="quiet" onClick={onBack}>
          <Icon name="back" small />
          {from === 'guide' ? 'Back to the checklist' : 'Back to the Inbox'}
        </Button>
      </div>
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
            detail="Send them what they need. You keep using the practice Inbox."
            selected={who === 'team'}
            onSelect={() => choose('team')}
          />
          <OptionCard
            title="I will do it"
            detail="Check what you need first."
            selected={who === 'me'}
            onSelect={() => choose('me')}
          />
        </div>

        {who && (
          <section className={styles.section} aria-labelledby="needs-heading">
            <div className={styles.callout}>
              <h2 id="needs-heading" className={styles.heading}>
                {who === 'team' ? 'What they will need' : 'What you will need'}
              </h2>
              <ul className={styles.needs}>
                {needs.map((need) => (
                  <li key={need}>{need}</li>
                ))}
              </ul>
            </div>
            <div className={styles.actions}>
              {who === 'team' ? (
                <Button variant="primary" onClick={send}>
                  {sharing ? 'Send setup message' : copied === 'copied' ? 'Copied' : 'Copy setup message'}
                </Button>
              ) : (
                <>
                  <Button variant="primary" onClick={onConnect}>
                    Connect WhatsApp
                  </Button>
                  <Button onClick={send}>{sharing ? 'Send this list to myself' : 'Copy this list'}</Button>
                </>
              )}
              <p className={styles.hint} role="status">
                {who === 'me' && copied === 'copied' && 'Copied. Paste it somewhere you will see it later.'}
                {copied === 'shared' && 'Shared. You can keep using the practice Inbox.'}
                {who === 'team' && copied === 'copied' && 'Paste it into a chat or email to your teammate.'}
                {copied === 'failed' && 'Copying was blocked by your browser. Select the list above instead.'}
              </p>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
