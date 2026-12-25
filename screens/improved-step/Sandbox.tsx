import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Button,
  ChannelIcon,
  CoachMark,
  Conversation,
  Icon,
  OptionCard,
  type Message,
} from '../../components';
import { AppShell, ShowOnly } from '../AppShell';
import styles from '../layout.module.css';
import { Choice } from './Choice';
import { HeaderMenu } from './HeaderMenu';
import { chats, stages, team } from './sampleChats';

/** On a phone the Inbox shows one of these at a time. Wider screens show both. */
type View = 'chats' | 'chat';

/** In the order of Respond.io's own Inbox tour. */
const tasks = ['reply', 'owner', 'contact', 'stage', 'close'] as const;
type Task = (typeof tasks)[number];

const nothingDone: Record<Task, boolean> = { reply: false, owner: false, contact: false, stage: false, close: false };

interface Progress {
  messages: Message[];
  replied: boolean;
  typing: boolean;
  stage: string;
  owner: string | null;
  closed: boolean;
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
        closed: false,
      },
    ]),
  );

export interface SandboxProps {
  /** How many of the guide's steps are done. */
  guideDone: number;
  /** True once a channel is connected, so the bar stops asking for one. */
  connected: boolean;
  onConnect: () => void;
  onLeave: () => void;
  /** Called once all practice tasks are done. */
  onFinish: () => void;
}

/** The improved step: do the daily work first, with guides that point at the real controls. */
export function Sandbox({ guideDone, connected, onConnect, onLeave, onFinish }: SandboxProps) {
  const [activeId, setActiveId] = useState(chats[0].id);
  const [progress, setProgress] = useState(startingProgress);
  const [done, setDone] = useState(nothingDone);
  const [view, setView] = useState<View>('chat');
  const [folder, setFolder] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [guiding, setGuiding] = useState(true);
  /** The task the guide points at. Null means the first one that is not done. */
  const [guideTask, setGuideTask] = useState<Task | null>('reply');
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
      closed: false,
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
        complete('reply');
      }, 1400),
    );
  };

  const toDo = tasks.find((task) => !done[task]);
  const finished = !toDo;
  const current = finished ? undefined : guiding ? (guideTask ?? toDo) : toDo;

  const taskAfter = (key: Task) => tasks[tasks.indexOf(key) + 1] ?? null;
  const taskBefore = (key: Task) => tasks[tasks.indexOf(key) - 1];

  /** Doing a task moves the guide on. Pressing Next moves it on too, but does not count as done. */
  const complete = (key: Task) => {
    setDone((now) => ({ ...now, [key]: true }));
    setGuideTask((now) => (now === key ? taskAfter(key) : now));
  };

  const endGuide = () => setGuiding(false);

  const startGuide = () => {
    setGuideTask(null);
    // The guide talks about this customer.
    setActiveId(chats[0].id);
    setView('chat');
    setGuiding(true);
  };

  /** What every guide shares. The page is free while the customer answers, so people can watch it. */
  const guideFor = (key: Task) => {
    const next = taskAfter(key);
    const before = taskBefore(key);
    return {
      open: guiding && current === key && !state.typing,
      spotlight: true,
      step: tasks.indexOf(key) + 1,
      total: tasks.length,
      onNext: next ? () => setGuideTask(next) : endGuide,
      onBack: before ? () => setGuideTask(before) : undefined,
      onSkip: endGuide,
    };
  };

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
  /** Stands in for a folder that the practice does not use. */
  const quietFolder = (
    <div className={styles.folder} aria-hidden="true">
      <span className={styles.placeholderIcon} />
      <span className={styles.placeholderName} />
    </div>
  );

  // The guide had focus, so give it a place to go.
  useEffect(() => {
    if (!guiding) heading.current?.focus({ preventScroll: true });
  }, [guiding]);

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
    setDone(nothingDone);
    setGuideTask('reply');
    setGuiding(true);
    setActiveId(chats[0].id);
    setFolder('All');
    setView('chat');
  };

  const practiceBar = (
    <header className={styles.practiceBar}>
      <div className={styles.practiceText} aria-live="polite">
        <Icon name={connected || finished ? 'circle-tick' : 'info'} />
        <h1 ref={heading} className={styles.heading} tabIndex={-1}>
          {connected ? 'Your channel is connected' : finished ? 'Well done! Connect your channel now' : 'Connect your channel now'}
        </h1>
      </div>
      <div className={styles.practiceActions}>
        {finished && <Button onClick={restart}>Try again</Button>}
        {!finished && !guiding && <Button onClick={startGuide}>Show guide</Button>}
        <Button onClick={onLeave}>
          <span className={styles.wideOnly}>Onboarding checklist</span>
          <span className={styles.phoneOnly}>Checklist</span>
        </Button>
        {!connected && (
          <Button variant={finished ? 'primary' : 'secondary'} onClick={onConnect}>
            Connect channel
          </Button>
        )}
      </div>
    </header>
  );

  const stageMenu = (
    <CoachMark
      {...guideFor('stage')}
      quiet={menuOpen}
      placement="bottom"
      title="Never lose track of a lead again&nbsp;🧭"
      text="Lifecycle stages show who is browsing and who is ready to buy. Aisha wants to buy, so choose Hot Lead."
    >
      <HeaderMenu
        name="Lifecycle stage"
        icon="next"
        onToggle={setMenuOpen}
        value={
          <Choice value={state.stage}>
            <span aria-hidden="true">{stageOf(state.stage).emoji}</span>
            {state.stage}
          </Choice>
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
                if (name !== 'New Lead') complete('stage');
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
      {...guideFor('owner')}
      quiet={menuOpen}
      placement="bottom-end"
      title="Stay on top of your conversations&nbsp;📥"
      text="New messages land in Unassigned. Pick a teammate, or take this one yourself."
    >
      <HeaderMenu
        name="Assigned to"
        icon="down"
        align="end"
        onToggle={setMenuOpen}
        value={<Choice value={ownerOf(state.owner)?.name ?? 'Unassigned'} />}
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
                complete('owner');
                close();
              }}
            />
          ))
        }
      </HeaderMenu>
    </CoachMark>
  );

  const contactMenu = (
    <CoachMark
      {...guideFor('contact')}
      quiet={menuOpen}
      placement="bottom-end"
      title="Get to know your contacts&nbsp;🧠"
      text="Open the contact details to see who you are talking to."
    >
      <HeaderMenu
        name="Contact details"
        align="end"
        onToggle={(open) => {
          setMenuOpen(open);
          // Done once they have looked, so the guide does not cover the details.
          if (!open) complete('contact');
        }}
        value={<Icon name="contacts" />}
      >
        {(close) => (
          <div className={styles.contact}>
            <dl>
              <dt>Name</dt>
              <dd>{chat.name}</dd>
              <dt>Channel</dt>
              <dd>{chat.channel}</dd>
              <dt>City</dt>
              <dd>{chat.city}</dd>
              <dt>Language</dt>
              <dd>{chat.language}</dd>
            </dl>
            <Button onClick={close}>Close details</Button>
          </div>
        )}
      </HeaderMenu>
    </CoachMark>
  );

  const closeButton = (
    <CoachMark
      {...guideFor('close')}
      placement="bottom-end"
      title="Close conversations when you’re done&nbsp;✅"
      text="Press Close to keep your Inbox tidy. You can reopen the chat any time."
    >
      <span className={styles.closeChat}>
        <Button
          onClick={() => {
            event(chat.id, state.closed ? 'Conversation reopened by you' : 'Conversation closed by you', {
              closed: !state.closed,
            });
            if (!state.closed) complete('close');
          }}
        >
          <Icon name="circle-tick" small />
          {state.closed ? 'Reopen' : 'Close'}
        </Button>
      </span>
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
          </div>
          <div className={styles.folderList} role="group" aria-label="Folders">
            {folderButton('All', <Icon name="inbox" />)}
            {folderButton('Mine', <Icon name="mine" />)}
            {quietFolder}
            {folderButton('Unassigned', <Icon name="person" />)}
            {quietFolder}
            {quietFolder}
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
        </section>

        <section className={styles.chats} aria-labelledby="chats-heading">
          <div className={styles.columnTop}>
            <h2 id="chats-heading" className={styles.tab}>
              Chats
            </h2>
            <ShowOnly className={styles.otherTab}>Calls</ShowOnly>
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
                        <Choice value={now.stage}>
                          <span aria-hidden="true">{stageOf(now.stage).emoji}</span> {now.stage}
                        </Choice>
                      </span>
                      <Choice value={ownerOf(now.owner)?.name ?? 'Unassigned'} />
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
            {/* Stand-ins for other customers, so the list looks real but only one chat asks for attention. */}
            {folder === 'All' &&
              [1, 2].map((row) => (
                <div key={row} className={styles.placeholder} aria-hidden="true">
                  <span className={styles.placeholderFace} />
                  <span className={styles.placeholderText}>
                    <span />
                    <span />
                  </span>
                </div>
              ))}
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
                {closeButton}
              </>
            }
            messages={state.messages}
            typing={state.typing}
            suggestedReply={state.replied ? undefined : chat.suggestedReply}
            onSend={reply}
            guide={{
              ...guideFor('reply'),
              placement: 'top-end',
              title: 'Welcome to your Inbox\u00a0🚀',
              text: 'Aisha is waiting. Use a suggested reply, then press Send. This is practice, so no real person gets it.',
            }}
          />
        </div>

        <div className={styles.sideTools}>
          {contactMenu}
          <div className={styles.otherTools} aria-hidden="true">
            {[1, 2, 3, 4].map((tool) => (
              <span key={tool} />
            ))}
          </div>
        </div>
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
