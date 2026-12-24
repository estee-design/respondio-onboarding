import { useEffect, useRef, useState } from 'react';
import { Button, ChecklistItem, CoachMark, Conversation, OptionCard, type Message } from '../../components';
import styles from './layout.module.css';
import { chats, stages, team } from './sampleChats';

interface Progress {
  messages: Message[];
  replied: boolean;
  typing: boolean;
  stage: string;
  owner: string | null;
}

const startingProgress = (): Record<string, Progress> =>
  Object.fromEntries(
    chats.map((chat) => [
      chat.id,
      { messages: chat.messages, replied: false, typing: false, stage: 'New Lead', owner: null },
    ]),
  );

/** The improved step: do the daily work first, with guides that point at the real controls. */
export function Sandbox({ onStartTrial, onLeave }: { onStartTrial: () => void; onLeave: () => void }) {
  const [activeId, setActiveId] = useState(chats[0].id);
  const [progress, setProgress] = useState(startingProgress);
  const [done, setDone] = useState({ reply: false, stage: false, owner: false });
  const timers = useRef<number[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const chat = chats.find((item) => item.id === activeId)!;
  const state = progress[activeId];

  const update = (id: string, change: (current: Progress) => Partial<Progress>) =>
    setProgress((all) => ({ ...all, [id]: { ...all[id], ...change(all[id]) } }));

  const reply = (text: string) => {
    const first = !state.replied;
    update(chat.id, (current) => ({
      replied: true,
      typing: first,
      messages: [...current.messages, { id: `r${current.messages.length}`, from: 'team', text, time: 'Now' }],
    }));
    if (!first) {
      return;
    }
    timers.current.push(
      window.setTimeout(() => {
        update(chat.id, (current) => ({
          typing: false,
          messages: [
            ...current.messages,
            { id: `c${current.messages.length}`, from: 'customer', text: chat.answer, time: 'Now' },
          ],
        }));
        setDone((current) => ({ ...current, reply: true }));
      }, 1400),
    );
  };

  const tasks = [
    { key: 'reply', title: 'Reply to a customer' },
    { key: 'stage', title: 'Label the lead' },
    { key: 'owner', title: 'Assign the chat' },
  ] as const;
  const current = tasks.find((task) => !done[task.key])?.key;
  const finished = !current;

  // On a phone the last task sits far below the heading, so bring the result into view.
  useEffect(() => {
    if (!finished) return;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [finished]);

  const restart = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    setProgress(startingProgress());
    setDone({ reply: false, stage: false, owner: false });
    setActiveId(chats[0].id);
  };

  return (
    <>
      <header className={styles.bar}>
        <p className={styles.brand}>respond.io sandbox</p>
        <Button variant="quiet" onClick={onLeave}>
          Leave
        </Button>
      </header>
      <main>
        <div className={styles.status}>
          <div className={styles.intro} aria-live="polite">
            <h1 ref={heading} className={styles.title} tabIndex={-1}>
              {finished ? 'You handled your first customer' : 'Answer your first customer'}
            </h1>
            <p className={styles.lead}>
              {finished
                ? 'You replied, labelled the lead and assigned the chat. Next, do it with your own customers.'
                : 'These are practice chats. Nothing you send reaches a real person.'}
            </p>
          </div>
          {finished ? (
            <div className={styles.actions}>
              <Button variant="primary" onClick={onStartTrial}>
                Start free trial
              </Button>
              <Button onClick={restart}>Try again</Button>
            </div>
          ) : (
            <ol className={styles.steps} aria-label="Practice tasks">
              {tasks.map((task, index) => (
                <ChecklistItem
                  key={task.key}
                  size="compact"
                  step={index + 1}
                  title={task.title}
                  status={done[task.key] ? 'done' : task.key === current ? 'current' : 'todo'}
                />
              ))}
            </ol>
          )}
        </div>

        <div className={styles.inbox}>
          <div className={`${styles.section} ${styles.chats}`} role="group" aria-labelledby="chats-heading">
            <h2 id="chats-heading" className={styles.heading}>
              Chats
            </h2>
            <div className={styles.options}>
              {chats.map((item) => (
                <OptionCard
                  key={item.id}
                  size="compact"
                  title={item.name}
                  detail={item.channel}
                  initials={item.initials}
                  meta={item.time}
                  selected={item.id === activeId}
                  onSelect={() => setActiveId(item.id)}
                />
              ))}
            </div>
          </div>

          <Conversation
            key={chat.id}
            contactName={chat.name}
            channel={chat.channel}
            note="Practice chat"
            messages={state.messages}
            typing={state.typing}
            suggestedReply={state.replied ? undefined : chat.suggestedReply}
            onSend={reply}
            guide={{
              open: current === 'reply' && !state.typing,
              step: 1,
              total: 3,
              title: 'Reply here',
              text: 'WhatsApp, Instagram and email all arrive in this one place.',
            }}
          />

          <div className={styles.panel}>
            <CoachMark
              open={current === 'stage'}
              placement="left"
              step={2}
              total={3}
              title="Choose Hot Lead"
              text="This customer is ready to buy. A label helps you follow up."
            >
              <div className={styles.group} role="group" aria-labelledby="stage-heading">
                <h2 id="stage-heading" className={styles.heading}>
                  Lead stage
                </h2>
                <div className={styles.options}>
                  {stages.map((stage) => (
                    <OptionCard
                      key={stage}
                      size="compact"
                      title={stage}
                      selected={state.stage === stage}
                      onSelect={() => {
                        update(chat.id, () => ({ stage }));
                        if (stage !== 'New Lead') setDone((now) => ({ ...now, stage: true }));
                      }}
                    />
                  ))}
                </div>
              </div>
            </CoachMark>
            <CoachMark
              open={current === 'owner'}
              placement="left"
              step={3}
              total={3}
              title="Assign this chat"
              text="Pick a teammate and they take over with the full history."
            >
              <div className={styles.group} role="group" aria-labelledby="owner-heading">
                <h2 id="owner-heading" className={styles.heading}>
                  Assigned to
                </h2>
                <div className={styles.options}>
                  {team.map((person) => (
                    <OptionCard
                      key={person.id}
                      size="compact"
                      title={person.name}
                      detail={person.role}
                      initials={person.initials}
                      selected={state.owner === person.id}
                      onSelect={() => {
                        update(chat.id, () => ({ owner: person.id }));
                        setDone((now) => ({ ...now, owner: true }));
                      }}
                    />
                  ))}
                </div>
              </div>
            </CoachMark>
          </div>
        </div>
      </main>
    </>
  );
}
