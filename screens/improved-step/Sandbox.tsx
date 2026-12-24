import { useEffect, useRef, useState } from 'react';
import { Button, ChecklistItem, CoachMark, Conversation, OptionCard, type Message } from '../../components';
import { AppShell } from '../AppShell';
import styles from '../layout.module.css';
import { chats, stages, team } from './sampleChats';

/** On a phone the Inbox shows one of these at a time. Wider screens show all three. */
type View = 'chats' | 'chat' | 'details';

const views: { key: View; label: string }[] = [
  { key: 'chats', label: 'Chats' },
  { key: 'chat', label: 'Chat' },
  { key: 'details', label: 'Details' },
];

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

export interface SandboxProps {
  onConnect: () => void;
  onLeave: () => void;
  /** Called once all three practice tasks are done. */
  onFinish: () => void;
}

/** The improved step: do the daily work first, with guides that point at the real controls. */
export function Sandbox({ onConnect, onLeave, onFinish }: SandboxProps) {
  const [activeId, setActiveId] = useState(chats[0].id);
  const [progress, setProgress] = useState(startingProgress);
  const [done, setDone] = useState({ reply: false, stage: false, owner: false });
  const [view, setView] = useState<View>('chat');
  const timers = useRef<number[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const inbox = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const chat = chats.find((item) => item.id === activeId)!;
  const state = progress[activeId];

  const update = (id: string, change: (current: Progress) => Partial<Progress>) =>
    setProgress((all) => ({ ...all, [id]: { ...all[id], ...change(all[id]) } }));

  const show = (next: View) => {
    setView(next);
    window.scrollTo(0, 0);
    inbox.current?.focus({ preventScroll: true });
  };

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
    { key: 'reply', title: 'Reply' },
    { key: 'stage', title: 'Label' },
    { key: 'owner', title: 'Assign' },
  ] as const;
  const current = tasks.find((task) => !done[task.key])?.key;
  const finished = !current;
  const owners = Object.values(progress).map((item) => item.owner);
  const folders = [
    { name: 'All', count: owners.length },
    { name: 'Mine', count: owners.filter((owner) => owner === 'you').length },
    { name: 'Unassigned', count: owners.filter((owner) => !owner).length },
  ];

  // Bring the result into view, wherever the last task was finished.
  useEffect(() => {
    if (!finished) return;
    onFinish();
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [finished]);

  const restart = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    setProgress(startingProgress());
    setDone({ reply: false, stage: false, owner: false });
    setActiveId(chats[0].id);
    setView('chat');
  };

  return (
    <AppShell current="inbox">
      <div className={styles.sandbox}>
        <main className={styles.workspace}>
          <div className={styles.status}>
            <div className={styles.intro} aria-live="polite">
              <h1 ref={heading} className={styles.title} tabIndex={-1}>
                {finished ? 'You handled your first customer' : 'Answer your first customer'}
              </h1>
              <p className={`${styles.lead} ${finished ? '' : styles.practice}`}>
                {finished
                  ? 'You replied, labelled the lead and assigned the chat. Next, do it with your own customers.'
                  : 'Practice chats. No real person gets your replies.'}
              </p>
            </div>
            {finished ? (
              <div className={styles.steps}>
                <Button variant="primary" onClick={onConnect}>
                  Connect my channels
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
            <Button onClick={onLeave}>Onboarding checklist</Button>
          </div>

          <div ref={inbox} className={styles.inbox} data-view={view} tabIndex={-1}>
            <section className={styles.folders} aria-labelledby="folders-heading">
              <h2 id="folders-heading" className={styles.brand}>
                Inbox
              </h2>
              <ul className={styles.counts}>
                {folders.map(({ name, count }) => (
                  <li key={name}>
                    {name} <span>{count}</span>
                  </li>
                ))}
              </ul>
              <h3 className={styles.heading}>Lifecycle</h3>
              <ul className={styles.counts}>
                {stages.map((stage) => (
                  <li key={stage.name}>
                    <span aria-hidden="true">{stage.emoji}</span> {stage.name}{' '}
                    <span>{Object.values(progress).filter((item) => item.stage === stage.name).length}</span>
                  </li>
                ))}
              </ul>
            </section>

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
                    onSelect={() => {
                      setActiveId(item.id);
                      setView('chat');
                    }}
                  />
                ))}
              </div>
            </div>

            <div className={styles.thread}>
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
                  text: 'All your channels arrive here.',
                }}
              />
            </div>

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
                    Lifecycle stage
                  </h2>
                  <div className={styles.options}>
                    {stages.map(({ name: stage }) => (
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
        <nav className={styles.tabs} aria-label="Inbox views">
          {view !== 'details' && done.reply && !finished && (
            <div className={styles.next}>
              <Button variant="primary" onClick={() => show('details')}>
                {current === 'stage' ? 'Next: label this lead' : 'Next: assign this chat'}
              </Button>
            </div>
          )}
          {views.map((item) => (
            <Button
              key={item.key}
              variant={item.key === view ? 'secondary' : 'quiet'}
              aria-current={item.key === view ? 'true' : undefined}
              onClick={() => show(item.key)}
            >
              {item.label}
            </Button>
          ))}
        </nav>
      </div>
    </AppShell>
  );
}
