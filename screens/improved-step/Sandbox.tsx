import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Button,
  ChannelIcon,
  ChecklistItem,
  CoachMark,
  Conversation,
  Icon,
  OptionCard,
  type IconName,
  type Message,
} from '../../components';
import { AppShell, ShowOnly } from '../AppShell';
import styles from '../layout.module.css';
import { HeaderMenu } from './HeaderMenu';
import { chats, stages, team } from './sampleChats';

/** On a phone the Inbox shows one of these at a time. Wider screens show both. */
type View = 'chats' | 'chat';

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
      {
        messages: [{ id: 'opened', from: 'system', text: 'Conversation opened by Contact', time: chat.time }, ...chat.messages],
        replied: false,
        typing: false,
        stage: 'New Lead',
        owner: null,
      },
    ]),
  );

export interface SandboxProps {
  /** How many of the guide's steps are done. */
  guideDone: number;
  onConnect: () => void;
  onLeave: () => void;
  /** Called once all three practice tasks are done. */
  onFinish: () => void;
}

/** The improved step: do the daily work first, with guides that point at the real controls. */
export function Sandbox({ guideDone, onConnect, onLeave, onFinish }: SandboxProps) {
  const [activeId, setActiveId] = useState(chats[0].id);
  const [progress, setProgress] = useState(startingProgress);
  const [done, setDone] = useState({ reply: false, stage: false, owner: false });
  const [view, setView] = useState<View>('chat');
  const [folder, setFolder] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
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

  const event = (id: string, text: string, change: Partial<Progress>) =>
    update(id, (now) => ({
      ...change,
      messages: [...now.messages, { id: `s${now.messages.length}`, from: 'system', text, time: 'Now' }],
    }));

  const inFolder = (id: string, name: string) => {
    const { owner, stage: label } = progress[id];
    if (name === 'All') return true;
    if (name === 'Mine') return owner === 'you';
    if (name === 'Unassigned') return !owner;
    return label === name;
  };
  const shown = chats.filter((item) => inFolder(item.id, folder));
  const stageOf = (name: string) => stages.find((stage) => stage.name === name)!;
  const ownerOf = (id: string | null) => team.find((person) => person.id === id);

  const folderButton = (name: string, mark: ReactNode) => {
    const count = chats.filter((item) => inFolder(item.id, name)).length;
    return (
      <button type="button" className={styles.folder} aria-pressed={folder === name} onClick={() => setFolder(name)}>
        {mark}
        <span>{name}</span>
        {count > 0 && <span className={styles.count}>{count}</span>}
      </button>
    );
  };
  const quietFolder = (name: string, icon: IconName) => (
    <ShowOnly className={styles.folder}>
      <Icon name={icon} />
      <span>{name}</span>
    </ShowOnly>
  );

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
    setFolder('All');
    setView('chat');
  };

  const practiceBar = (
    <header className={styles.practiceBar}>
      <div className={styles.practiceText} aria-live="polite">
        <h1 ref={heading} className={styles.heading} tabIndex={-1}>
          {finished ? 'You handled your first customer' : 'Answer your first customer'}
        </h1>
        <p className={finished ? styles.text : styles.practiceNote}>
          {finished ? 'Next, do it with your own customers.' : 'Practice chats. No real person gets your replies.'}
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
    </header>
  );

  const stageMenu = (
    <CoachMark
      open={current === 'stage' && !menuOpen}
      placement="bottom"
      step={2}
      total={3}
      title="Label this lead"
      text="This customer is ready to buy. Open the stage and choose Hot Lead."
    >
      <HeaderMenu
        name="Lifecycle stage"
        icon="next"
        onToggle={setMenuOpen}
        value={
          <>
            <span aria-hidden="true">{stageOf(state.stage).emoji}</span>
            {state.stage}
          </>
        }
      >
        {(close) =>
          stages.map(({ name, emoji }) => (
            <OptionCard
              key={name}
              size="compact"
              title={`${emoji} ${name}`}
              selected={state.stage === name}
              onSelect={() => {
                if (name !== state.stage) event(chat.id, `Lifecycle Stage ${name} added`, { stage: name });
                if (name !== 'New Lead') setDone((now) => ({ ...now, stage: true }));
                close();
              }}
            />
          ))
        }
      </HeaderMenu>
    </CoachMark>
  );

  const ownerMenu = (
    <CoachMark
      open={current === 'owner' && !menuOpen}
      placement="bottom-end"
      step={3}
      total={3}
      title="Assign this chat"
      text="Pick a teammate and they take over with the full history."
    >
      <HeaderMenu
        name="Assigned to"
        icon="down"
        align="end"
        onToggle={setMenuOpen}
        value={ownerOf(state.owner)?.name ?? 'Unassigned'}
      >
        {(close) =>
          team.map((person) => (
            <OptionCard
              key={person.id}
              size="compact"
              title={person.name}
              detail={person.role}
              initials={person.initials}
              selected={state.owner === person.id}
              onSelect={() => {
                if (person.id !== state.owner) {
                  event(chat.id, person.id === 'you' ? 'You assigned this to yourself' : `Assigned to ${person.name}`, {
                    owner: person.id,
                  });
                }
                setDone((now) => ({ ...now, owner: true }));
                close();
              }}
            />
          ))
        }
      </HeaderMenu>
    </CoachMark>
  );

  return (
    <AppShell current="inbox" done={guideDone} banner={practiceBar}>
      <main ref={inbox} className={styles.inbox} data-view={view} tabIndex={-1}>
        <section className={styles.folders} aria-labelledby="folders-heading">
          <div className={styles.columnTop}>
            <h2 id="folders-heading" className={styles.brand}>
              Inbox
            </h2>
            <ShowOnly>
              <Icon name="search" />
              <Icon name="dashboard" />
            </ShowOnly>
          </div>
          <div className={styles.folderList} role="group" aria-label="Folders">
            {folderButton('All', <Icon name="inbox" />)}
            {folderButton('Mine', <Icon name="mine" />)}
            {quietFolder('Collaborations', 'people')}
            {folderButton('Unassigned', <Icon name="person" />)}
            {quietFolder('Incoming Calls', 'phone')}
            {quietFolder('Create AI Agent', 'agent')}
          </div>
          <h3 id="lifecycle-heading" className={styles.folderHeading}>
            Lifecycle
          </h3>
          <div className={styles.folderList} role="group" aria-labelledby="lifecycle-heading">
            {stages.map(({ name, emoji }) => (
              <Fragment key={name}>
                {folderButton(
                  name,
                  <span className={styles.emoji} aria-hidden="true">
                    {emoji}
                  </span>,
                )}
              </Fragment>
            ))}
          </div>
          {['Team Inbox', 'Custom Inbox'].map((name) => (
            <div key={name} className={styles.emptyFolder}>
              <h3 className={styles.folderHeading}>{name}</h3>
              <p className={styles.hint}>No inboxes created</p>
            </div>
          ))}
        </section>

        <section className={styles.chats} aria-labelledby="chats-heading">
          <div className={styles.columnTop}>
            <h2 id="chats-heading" className={styles.tab}>
              Chats
            </h2>
            <ShowOnly className={styles.chatTools}>
              <span className={styles.otherTab}>Calls</span>
              <Icon name="contacts" />
              <Icon name="search" />
            </ShowOnly>
          </div>
          <ShowOnly className={styles.filters}>
            Open, Newest <Icon name="down" small />
            <span className={styles.toggle} /> <small>Unreplied</small>
          </ShowOnly>
          <div className={styles.chatList}>
            {shown.length === 0 && <p className={styles.nothing}>No conversations to show</p>}
            {shown.map((item) => {
              const now = progress[item.id];
              const last = now.messages.filter((message) => message.from !== 'system').at(-1)!;
              return (
                <OptionCard
                  key={item.id}
                  size="compact"
                  title={item.name}
                  detail={last.from === 'team' ? `You: ${last.text}` : last.text}
                  initials={item.initials}
                  badge={<ChannelIcon name={item.mark} />}
                  meta={item.time}
                  footer={
                    <>
                      <span className={styles.chip}>
                        <span aria-hidden="true">{stageOf(now.stage).emoji}</span> {now.stage}
                      </span>
                      <span>{ownerOf(now.owner)?.name ?? 'Unassigned'}</span>
                    </>
                  }
                  selected={item.id === activeId}
                  onSelect={() => {
                    setActiveId(item.id);
                    setView('chat');
                  }}
                />
              );
            })}
          </div>
        </section>

        <div className={styles.thread}>
          <Conversation
            key={chat.id}
            contactName={chat.name}
            channel={chat.channel}
            channelIcon={<ChannelIcon name={chat.mark} />}
            note="Practice chat"
            controls={
              <>
                {stageMenu}
                <span className={styles.push} />
                {ownerMenu}
                <ShowOnly className={styles.chatActions}>
                  <Icon name="people" />
                  <Icon name="search" />
                  <Icon name="clock" />
                  <Icon name="phone" />
                  <Button>
                    <Icon name="circle-tick" small />
                    Close
                  </Button>
                  <Icon name="more" />
                </ShowOnly>
              </>
            }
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
          <ShowOnly className={styles.threadEnd}>
            <span>
              <Icon name="note" small /> Add comment
            </span>
            <span className={styles.ai}>
              <Icon name="sparkle" small /> Summarize
            </span>
          </ShowOnly>
        </div>

        <ShowOnly className={styles.sideTools}>
          {(['contacts', 'phone', 'attach', 'clock', 'plus'] as const).map((name) => (
            <span key={name}>
              <Icon name={name} />
            </span>
          ))}
        </ShowOnly>
      </main>
      <nav className={styles.tabs} aria-label="Inbox views">
        {(['chats', 'chat'] as const).map((name) => (
          <Button
            key={name}
            variant={name === view ? 'secondary' : 'quiet'}
            aria-current={name === view ? 'true' : undefined}
            onClick={() => show(name)}
          >
            {name === 'chats' ? 'Chats' : 'Chat'}
          </Button>
        ))}
      </nav>
    </AppShell>
  );
}
