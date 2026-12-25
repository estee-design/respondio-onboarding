import { useEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import { Button, ChecklistItem, Conversation, Icon, OptionCard } from '../../components';
import styles from '../layout.module.css';

type Messages = ComponentProps<typeof Conversation>['messages'];
type Job = 'questions' | 'details';
type Hours = 'outside' | 'any';

type Draft = {
  step: 1 | 2 | 3;
  job: Job | null;
  name: string | null;
  hours: Hours | null;
  /** They read the warning about "any time" and want to keep it. */
  anyTimeKept: boolean;
  messages: Messages;
  isOn: boolean;
};

const WAIT = 1500;
const STEPS = ['Choose its job', 'Choose when', 'Try it'];
const NAMES = ['Mia', 'Leo', 'Shop Assistant'];

const FIRST_MESSAGE: Record<Job, string> = {
  questions: 'Hi, are you open on Saturday?',
  details: 'Hi, I would like to place an order.',
};

/** Keeps the setup when people leave this screen and come back. A page reload clears it. */
let saved: Draft = {
  step: 1,
  job: null,
  name: null,
  hours: null,
  anyTimeKept: false,
  messages: [],
  isOn: false,
};

/** Sample answers for the practice chat. `answered` is how many answers came before this one. */
function practiceAnswer(job: Job, text: string, answered: number) {
  if (job === 'details') {
    if (answered === 0) return 'Happy to help! What is your name?';
    if (answered === 1) return 'Thank you. What is the best phone number or email to reach you?';
    return 'Thank you. A teammate will contact you soon.';
  }
  if (/\b(open|close|closed|hours?|saturday|sunday|today|tomorrow)\b/i.test(text)) {
    return 'We are open Monday to Saturday, 9 am to 6 pm.';
  }
  if (/\b(deliver|delivery|ship|shipping)\b/i.test(text)) {
    return 'Yes, we deliver. It usually takes 2 to 3 days.';
  }
  return 'I am not sure about that, so I will ask a teammate to answer you.';
}

export function SetUpAgent({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [draft, setDraft] = useState(saved);
  const [turningOn, setTurningOn] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const warning = useRef<HTMLParagraphElement>(null);

  const { step, job, name, hours, anyTimeKept, messages, isOn } = draft;
  const update = (changes: Partial<Draft>) => setDraft((now) => ({ ...now, ...changes }));

  useEffect(() => {
    saved = draft;
  }, [draft]);

  // The app focuses the title when the screen opens, so only move focus after a change.
  const shown = useRef({ step, isOn });
  useEffect(() => {
    if (isOn && !shown.current.isOn) title.current?.focus();
    else if (step !== shown.current.step) stepHeading.current?.focus();
    shown.current = { step, isOn };
  }, [step, isOn]);

  // In this chat the person plays the customer, so their messages are on the "team" side.
  const waitingForAnswer = messages.at(-1)?.from === 'team';
  const answers = messages.filter((message) => message.from === 'customer').length;

  useEffect(() => {
    const last = messages.at(-1);
    if (!job || last?.from !== 'team') return;
    const timer = setTimeout(() => {
      const text = practiceAnswer(job, last.text, answers);
      update({
        messages: [...messages, { id: String(messages.length + 1), from: 'customer', text, time: 'Now' }],
      });
    }, WAIT);
    return () => clearTimeout(timer);
  }, [messages, job, answers]);

  useEffect(() => {
    if (!turningOn) return;
    const timer = setTimeout(() => {
      setTurningOn(false);
      update({ isOn: true });
    }, WAIT);
    return () => clearTimeout(timer);
  }, [turningOn]);

  // A new job gives different answers, so the practice chat starts again.
  const chooseJob = (next: Job) => {
    if (next !== job) update({ job: next, messages: [] });
  };

  const needsDecision = hours === 'any' && !anyTimeKept;

  let turnOnHint = 'Send a message and wait for the answer. Then you can turn the AI Agent on.';
  if (turningOn) turnOnHint = 'Turning on the AI Agent. This takes a moment.';
  else if (waitingForAnswer) turnOnHint = 'Wait for the answer. Then you can turn the AI Agent on.';
  else if (answers > 0) turnOnHint = 'Try more messages, or turn the AI Agent on to let it answer real customers.';

  return (
    <>
      {!isOn && (
        <div className={styles.back}>
          <Button variant="quiet" onClick={onBack}>
            <Icon name="back" small />
            Back
          </Button>
        </div>
      )}
      <main className={styles.page}>
        <div className={styles.intro}>
          <h1 ref={title} className={styles.title} tabIndex={-1}>
            {isOn ? 'Your AI Agent is on' : 'Set up an AI Agent'}
          </h1>
          <p className={styles.lead}>
            {isOn
              ? `${name} now ${job === 'details' ? 'collects contact details from' : 'answers common questions from'} real customers, ${
                  hours === 'any' ? 'at any time' : 'only outside working hours'
                }.`
              : 'Nothing reaches real customers until you turn it on.'}
          </p>
        </div>

        <ol className={styles.steps}>
          {STEPS.map((label, index) => {
            const number = index + 1;
            const status = isOn || number < step ? 'done' : number === step ? 'current' : 'todo';
            return <ChecklistItem key={label} size="compact" step={number} title={label} status={status} />;
          })}
        </ol>

        {isOn && (
          <div className={styles.actions}>
            <Button variant="primary" onClick={onDone}>
              Open the Inbox
            </Button>
          </div>
        )}

        {!isOn && step === 1 && (
          <>
            <section className={styles.section}>
              <h2 ref={stepHeading} id="job-heading" className={styles.heading} tabIndex={-1}>
                Step 1 of 3: Choose what the AI Agent does
              </h2>
              <div className={styles.options} role="group" aria-labelledby="job-heading">
                <OptionCard
                  title="Answer common questions"
                  detail="Such as opening hours and delivery."
                  selected={job === 'questions'}
                  onSelect={() => chooseJob('questions')}
                />
                <OptionCard
                  title="Collect contact details"
                  detail="Asks for a name and a phone number or email, so your team can follow up."
                  selected={job === 'details'}
                  onSelect={() => chooseJob('details')}
                />
              </div>
            </section>
            <section className={styles.section}>
              <h2 id="name-heading" className={styles.heading}>
                Choose a name for the AI Agent
              </h2>
              <div className={styles.options} role="group" aria-labelledby="name-heading">
                {NAMES.map((option) => (
                  <OptionCard
                    key={option}
                    title={option}
                    selected={name === option}
                    onSelect={() => update({ name: option })}
                  />
                ))}
              </div>
              <div className={styles.actions}>
                <Button variant="primary" disabled={!job || !name} onClick={() => update({ step: 2 })}>
                  Continue
                </Button>
                <p className={styles.hint} role="status">
                  {!job || !name ? 'Choose what it does and a name to continue.' : ''}
                </p>
              </div>
            </section>
          </>
        )}

        {!isOn && step === 2 && (
          <section className={styles.section}>
            <h2 ref={stepHeading} id="hours-heading" className={styles.heading} tabIndex={-1}>
              Step 2 of 3: Choose when {name} replies
            </h2>
            <div className={styles.options} role="group" aria-labelledby="hours-heading">
              <OptionCard
                title="Only outside working hours"
                detail="Your team answers during the day. The AI Agent answers when you are closed."
                selected={hours === 'outside'}
                onSelect={() => update({ hours: 'outside', anyTimeKept: false })}
              />
              <OptionCard
                title="At any time"
                detail="The AI Agent answers day and night."
                selected={hours === 'any'}
                onSelect={() => update({ hours: 'any' })}
              />
            </div>
            <p ref={warning} className={styles.text} role="status" tabIndex={-1}>
              {hours === 'any' &&
                `${
                  anyTimeKept ? 'You chose to keep any time.' : 'Check with your team before you choose this.'
                } The AI Agent will also answer while your team is online, so two answers could reach one customer.`}
            </p>
            {needsDecision && (
              <div className={styles.actions}>
                <Button
                  onClick={() => {
                    update({ anyTimeKept: true });
                    // This button goes away, so keep the keyboard position next to it.
                    warning.current?.focus();
                  }}
                >
                  Keep any time
                </Button>
              </div>
            )}
            <div className={styles.actions}>
              <Button variant="primary" disabled={!hours || needsDecision} onClick={() => update({ step: 3 })}>
                Continue
              </Button>
              <Button variant="quiet" onClick={() => update({ step: 1 })}>
                Back to step 1
              </Button>
              <p className={styles.hint}>
                {!hours && 'Choose when it replies to continue.'}
                {needsDecision && 'To continue, keep any time or choose only outside working hours.'}
              </p>
            </div>
          </section>
        )}

        {!isOn && step === 3 && job && name && (
          <section className={styles.section}>
            <h2 ref={stepHeading} className={styles.heading} tabIndex={-1}>
              Step 3 of 3: Try it
            </h2>
            <p className={styles.text}>
              Write to {name} as if you were a customer. This is a practice chat with sample answers, so nothing is sent
              to a real customer.
            </p>
            <Conversation
              contactName={name}
              channel="Practice chat"
              note="Practice chat"
              messages={messages}
              typing={waitingForAnswer}
              suggestedReply={messages.length === 0 ? FIRST_MESSAGE[job] : undefined}
              onSend={(text) =>
                update({
                  messages: [...messages, { id: String(messages.length + 1), from: 'team', text, time: 'Now' }],
                })
              }
            />
            <div className={styles.actions}>
              {/* Not primary: Send in the chat is the primary button here. */}
              <Button loading={turningOn} disabled={answers === 0} onClick={() => setTurningOn(true)}>
                {turningOn ? 'Turning on' : 'Turn on the AI Agent'}
              </Button>
              <Button variant="quiet" disabled={turningOn} onClick={() => update({ step: 2 })}>
                Back to step 2
              </Button>
              <p className={styles.hint} role="status">
                {turnOnHint}
              </p>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
