import { useEffect, useRef, useState } from 'react';
import { Button, ChecklistItem, Icon, OptionCard } from '../../components';
import styles from '../layout.module.css';

type Step = 1 | 2 | 3 | 'finished';
type NumberChoice = 'new' | 'app' | 'personal';

const steps = [
  { step: 1, title: 'Choose a number' },
  { step: 2, title: 'Get details ready' },
  { step: 3, title: 'Log in to Meta' },
] as const;

const newNumberNeeds = [
  'Admin access to the business in Meta Business Suite',
  'A public business website',
  'The legal company name and address',
];

const appNumberNeeds = [
  'Admin access to the business in Meta Business Suite',
  'This phone number added to the business in Meta Business Suite',
  'WhatsApp Business app version 2.24.17 or later, already used to chat with customers',
];

const helpMessage = (needs: string[]) => `Hi, I am connecting our WhatsApp to Respond.io. I am missing some of what I need. Can you help me get these?

${needs.map((need) => `- ${need}`).join('\n')}

Thank you!`;

const numberStatus: Record<NumberChoice, string> = {
  new: 'You can continue with this number.',
  app: 'You can continue and keep using the app. Meta checks how the number has been used before it approves the connection.',
  personal:
    'Do not delete anything yet. This number only works here after its personal WhatsApp account is deleted, and its chats can be lost. Check with everyone who uses it first, or choose another number to continue.',
};

export interface ConnectWhatsAppProps {
  /** True when WhatsApp is already connected, so coming back does not start over. */
  connected: boolean;
  /** Where Back goes, so the button can name it. */
  from: 'guide' | 'inbox';
  onBack: () => void;
  /** Called as soon as the connection works, however people leave the screen after that. */
  onConnected: () => void;
  onDone: () => void;
}

export function ConnectWhatsApp({ connected, from, onBack, onConnected, onDone }: ConnectWhatsAppProps) {
  const [step, setStep] = useState<Step>(connected ? 'finished' : 1);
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
      onConnected();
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
      await navigator.clipboard.writeText(helpMessage(needs));
      setCopyStatus('Message copied. Paste it into a chat or email to someone who can help.');
    } catch {
      setCopyStatus('Could not copy the message. Send the list above instead.');
    }
  }

  const finished = step === 'finished';
  const needs = choice === 'app' ? appNumberNeeds : newNumberNeeds;

  function statusOf(item: number) {
    if (finished || item < step) return 'done';
    return item === step ? 'current' : 'todo';
  }

  return (
    <>
      {!finished && (
        <div className={styles.back}>
          <Button variant="quiet" onClick={onBack}>
            <Icon name="back" small />
            {from === 'guide' ? 'Back to the checklist' : 'Back to the Inbox'}
          </Button>
        </div>
      )}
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
              Step 1 of 3: Choose a number
            </h2>
            <p id="number-question" className={styles.text}>
              Which number will you use?
            </p>
            <div className={styles.options} role="group" aria-labelledby="number-question">
              <OptionCard
                title="A number that is not on WhatsApp"
                detail="It must be able to receive a text or call."
                selected={choice === 'new'}
                onSelect={() => setChoice('new')}
              />
              <OptionCard
                title="A number on the WhatsApp Business app"
                detail="You can keep using the app."
                selected={choice === 'app'}
                onSelect={() => setChoice('app')}
              />
              <OptionCard
                title="A number on a personal WhatsApp account"
                detail="Read the warning before you use this one."
                selected={choice === 'personal'}
                onSelect={() => setChoice('personal')}
              />
            </div>
            <p className={styles.text} role="status">
              {choice ? numberStatus[choice] : 'Choose a number to continue.'}
            </p>
            <div className={styles.actions}>
              <Button variant="primary" disabled={!choice || choice === 'personal'} onClick={() => goTo(2)}>
                Continue
              </Button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className={styles.section}>
            <h2 ref={stepHeadingRef} className={styles.heading} tabIndex={-1}>
              Step 2 of 3: Get details ready
            </h2>
            <div className={styles.callout}>
              <ul className={styles.needs}>
                {needs.map((need) => (
                  <li key={need}>{need}</li>
                ))}
              </ul>
            </div>
            <p className={styles.text}>Missing something? Copy a message that asks for it.</p>
            <div className={styles.actions}>
              <Button variant="primary" onClick={() => goTo(3)}>
                I have everything
              </Button>
              <Button onClick={copyMessage}>Copy message</Button>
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
            <p className={styles.text}>Meta owns WhatsApp, so you confirm the connection there.</p>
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
            <p className={styles.hint}>This is a prototype. No real account is connected, so the practice Inbox opens.</p>
          </div>
        )}
      </main>
    </>
  );
}
