import { useEffect, useRef, useState } from 'react';
import { Button, ChecklistItem, OptionCard } from '../../components';
import styles from '../layout.module.css';

type Step = 1 | 2 | 3 | 'finished';
type NumberChoice = 'new' | 'existing';

const steps = [
  { step: 1, title: 'Choose a phone number' },
  { step: 2, title: 'Check you have these ready' },
  { step: 3, title: 'Log in to Meta' },
] as const;

const needs = [
  'Admin access to the business in Meta Business Suite',
  'A public business website',
  'The legal company name and address',
];

const bossMessage = `Hi, I am connecting our WhatsApp to Respond.io. I am missing some of what I need. Can you help me get these?

${needs.map((need) => `- ${need}`).join('\n')}

Thank you!`;

const numberStatus: Record<NumberChoice, string> = {
  new: 'You can continue with this number.',
  existing:
    'Warning: to use this number here, its current WhatsApp account has to be deleted. Check with your boss first, or choose a number that is not on WhatsApp to continue.',
};

export function ConnectWhatsApp({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [step, setStep] = useState<Step>(1);
  const [choice, setChoice] = useState<NumberChoice | null>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [connecting, setConnecting] = useState(false);

  const titleRef = useRef<HTMLHeadingElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef<Step>(step);

  // The pressed button disappears when the step changes, so give focus a new home.
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    (step === 'finished' ? titleRef : stepHeadingRef).current?.focus();
  }, [step]);

  // Stands in for the Meta login. Going back or closing the screen cancels it.
  useEffect(() => {
    if (!connecting) return;
    const timer = window.setTimeout(() => {
      setConnecting(false);
      setStep('finished');
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [connecting]);

  function goTo(next: Step) {
    setConnecting(false);
    setCopyStatus('');
    setStep(next);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(bossMessage);
      setCopyStatus('Message copied. Paste it into a chat or email to your boss.');
    } catch {
      setCopyStatus('Could not copy the message. Send your boss the list above instead.');
    }
  }

  const finished = step === 'finished';

  function statusOf(item: number) {
    if (finished || item < step) return 'done';
    return item === step ? 'current' : 'todo';
  }

  return (
    <>
      <header className={styles.bar}>
        <p className={styles.brand}>Respond.io</p>
        <Button variant="quiet" onClick={onBack}>
          Back
        </Button>
      </header>
      <main className={styles.page}>
        <div className={styles.intro}>
          <h1 ref={titleRef} className={styles.title} tabIndex={-1}>
            {finished ? 'WhatsApp is connected' : 'Connect WhatsApp'}
          </h1>
          <p className={styles.lead}>
            {finished
              ? 'New WhatsApp messages from customers will arrive in your Inbox.'
              : 'It takes about 10 to 15 minutes when everything is ready.'}
          </p>
        </div>

        <ol className={styles.steps}>
          {steps.map((item) => (
            <ChecklistItem
              key={item.step}
              size="compact"
              step={item.step}
              title={item.title}
              status={statusOf(item.step)}
            />
          ))}
        </ol>

        {step === 1 && (
          <section className={styles.section}>
            <h2 ref={stepHeadingRef} className={styles.heading} tabIndex={-1}>
              Step 1 of 3: Choose a phone number
            </h2>
            <p id="number-question" className={styles.hint}>Which number will you use?</p>
            <div className={styles.options} role="group" aria-labelledby="number-question">
              <OptionCard
                title="A number that is not on WhatsApp"
                detail="It must be able to receive a text or call."
                selected={choice === 'new'}
                onSelect={() => setChoice('new')}
              />
              <OptionCard
                title="A number that is already on WhatsApp"
                detail="Its current WhatsApp account has to be deleted first."
                selected={choice === 'existing'}
                onSelect={() => setChoice('existing')}
              />
            </div>
            <p className={styles.hint} role="status">
              {choice ? numberStatus[choice] : 'Choose a number to continue.'}
            </p>
            <div className={styles.actions}>
              <Button variant="primary" disabled={choice !== 'new'} onClick={() => goTo(2)}>
                Continue
              </Button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className={styles.section}>
            <h2 ref={stepHeadingRef} className={styles.heading} tabIndex={-1}>
              Step 2 of 3: Check you have these ready
            </h2>
            <ul className={styles.needs}>
              {needs.map((need) => (
                <li key={need}>{need}</li>
              ))}
            </ul>
            <p className={styles.hint}>Missing something? Copy a message that asks your boss for it.</p>
            <div className={styles.actions}>
              <Button variant="primary" onClick={() => goTo(3)}>
                I have everything
              </Button>
              <Button onClick={copyMessage}>Copy message for my boss</Button>
              <Button variant="quiet" onClick={() => goTo(1)}>
                Back to step 1
              </Button>
            </div>
            <p className={styles.hint} role="status">
              {copyStatus}
            </p>
          </section>
        )}

        {step === 3 && (
          <section className={styles.section}>
            <h2 ref={stepHeadingRef} className={styles.heading} tabIndex={-1}>
              Step 3 of 3: Log in to Meta
            </h2>
            <p className={styles.hint}>Meta owns WhatsApp, so you confirm the connection there.</p>
            <p className={styles.hint}>
              This is a prototype. Meta will not open, and no real account is connected.
            </p>
            <div className={styles.actions}>
              <Button variant="primary" loading={connecting} onClick={() => setConnecting(true)}>
                {connecting ? 'Connecting' : 'Continue to Meta'}
              </Button>
              <Button variant="quiet" onClick={() => goTo(2)}>
                Back to step 2
              </Button>
            </div>
            <p className={styles.hint} role="status">
              {connecting ? 'Waiting for Meta. This takes a moment.' : ''}
            </p>
          </section>
        )}

        {finished && (
          <div className={styles.actions}>
            <Button variant="primary" onClick={onDone}>
              Open the Inbox
            </Button>
            <p className={styles.hint}>This is a prototype. No real account is connected.</p>
          </div>
        )}
      </main>
    </>
  );
}
