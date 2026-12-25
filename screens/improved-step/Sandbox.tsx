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
import { ConnectPrompt } from './ConnectPrompt';
import { HeaderMenu } from './HeaderMenu';
import { chats, stages, team } from './sampleChats';

/** On a phone the Inbox shows one of these at a time. Wider screens show both. */
type View = 'chats' | 'chat';

/** In the order of Respond.io's own Inbox tour, without its last step: closing a chat is not a core task to try first. */
const tasks = ['reply', 'owner', 'contact', 'stage'] as const;
type Task = (typeof tasks)[number];

const nothingDone: Record<Task, boolean> = { reply: false, owner: false, contact: false, stage: false };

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

/** Everything people have done in the practice. The app keeps it, so leaving the Inbox does not start it over. */
export interface Practice {
  chats: Record<string, Progress>;
  done: Record<Task, boolean>;
  /** False once people finish or skip the guide. */
  guiding: boolean;
  /** True once the pop-up has asked them to connect a channel. */
  asked: boolean;
}

export const startingPractice = (): Practice => ({
  chats: startingProgress(),
  done: nothingDone,
  guiding: true,
  asked: false,
});

export interface SandboxProps {
  practice: Practice;
  onPractice: (change: (now: Practice) => Practice) => void;
  /** How many of the guide's steps are done. */
  guideDone: number;
  /** True for a moment after people press Connect channel. */
  connecting: boolean;
  /** True once a channel is connected, so the bar stops asking for one. */
  connected: boolean;
  onConnect: () => void;
  onLeave: () => void;
  /** Called once all practice tasks are done. */
  onFinish: () => void;
}

/** The improved step: do the daily work first, with guides that point at the real controls. */
export function Sandbox({ practice, onPractice, guideDone, connecting, connected, onConnect, onLeave, onFinish }: SandboxProps) {
  const [activeId, setActiveId] = useState(chats[0].id);
  const { chats: progress, done, guiding, asked } = practice;
  const [view, setView] = useState<View>('chat');
  const [folder, setFolder] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  /** The task the guide points at. Null means the first one that is not done. */
  const [guideTask, setGuideTask] = useState<Task | null>(null);
  const [prompting, setPrompting] = useState(false);
  /** Top bar buttons the pointer has opened. They stay open until it leaves both, so neither slides away from it. */
  const [unfolded, setUnfolded] = useState({ guide: false, checklist: false });
  const askTimer = useRef<number>(undefined);
  const heading = useRef<HTMLHeadingElement>(null);
  const inbox = useRef<HTMLDivElement>(null);

  useEffect(() => () => window.clearTimeout(askTimer.current), []);

  const chat = chats.find((item) => item.id === activeId)!;
  const state = progress[activeId];

  const update = (id: string, change: (current: Progress) => Partial<Progress>) =>
    onPractice((now) => ({ ...now, chats: { ...now.chats, [id]: { ...now.chats[id], ...change(now.chats[id]) } } }));

  const setGuiding = (next: boolean) => onPractice((now) => ({ ...now, guiding: next }));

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
    // Not cleared when people leave: the customer still answers, so the chat is right when they come back.
    window.setTimeout(() => {
      update(chat.id, (current) => ({
        typing: false,
        messages: [
          ...current.messages,
          { id: `c${current.messages.length}`, from: 'customer', text: chat.answer, time: 'Now' },
        ],
      }));
      complete('reply');
    }, 1400);
  };

  const toDo = tasks.find((task) => !done[task]);
  const finished = !toDo;
  const current = finished ? undefined : guiding ? (guideTask ?? toDo) : toDo;

  const taskAfter = (key: Task) => tasks[tasks.indexOf(key) + 1] ?? null;
  const taskBefore = (key: Task) => tasks[tasks.indexOf(key) - 1];

  /** Doing a task moves the guide on. Pressing Next moves it on too, but does not count as done. */
  const complete = (key: Task) => {
    onPractice((now) => ({ ...now, done: { ...now.done, [key]: true } }));
    setGuideTask((now) => (now === key ? taskAfter(key) : now));
  };

  const endGuide = () => setGuiding(false);

  /** Asks once per practice, and never after a channel is connected. Skipping the guide does not ask. */
  const askToConnect = () => {
    if (connected || asked) return;
    onPractice((now) => ({ ...now, asked: true }));
    setPrompting(true);
  };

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
      onNext: () => {
        if (next) {
          setGuideTask(next);
          return;
        }
        endGuide();
        askToConnect();
      },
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

  // The pressed button goes away once a channel is connected, or straight away in the menus.
  useEffect(() => {
    if (connecting || connected) heading.current?.focus({ preventScroll: true });
  }, [connecting, connected]);

  // Bring the result into view, wherever the last task was finished.
  useEffect(() => {
    if (!finished) return;
    onFinish();
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
    // Let people see the result of their last action first.
    askTimer.current = window.setTimeout(askToConnect, 700);
  }, [finished]);

  // Back to the top bar, which still offers to connect a channel.
  useEffect(() => {
    if (!prompting && asked) heading.current?.focus({ preventScroll: true });
  }, [prompting]);

  const practiceBar = (
    <header className={styles.practiceBar}>
      {/* On phones the button below already says it, so the title only shows once there is no button. */}
      <div className={`${styles.practiceText} ${connected || connecting ? '' : styles.spokenOnPhone}`} aria-live="polite">
        <Icon name={connected || (finished && !connecting) ? 'circle-tick' : 'info'} />
        <h1 ref={heading} className={styles.heading} tabIndex={-1}>
          {connected ? 'Sample channel connected' : connecting ? 'Connecting a sample channel' : finished ? 'Well done! Connect your channel now' : 'Connect your channel now'}
        </h1>
      </div>
      {/* With a mouse, the first two show only an icon and unfold their name on hover or keyboard focus. */}
      <div className={styles.practiceActions}>
        <div className={styles.unfoldGroup} onPointerLeave={() => setUnfolded({ guide: false, checklist: false })}>
          {!finished && !guiding && (
            <Button onClick={startGuide} onPointerEnter={() => setUnfolded((now) => ({ ...now, guide: true }))}>
              <Icon name="play" small />
              <span className={styles.unfold} data-open={unfolded.guide}>
                <span>
                  <span className={styles.wideOnly}>Show guide</span>
                  <span className={styles.shortOnly}>Guide</span>
                </span>
              </span>
            </Button>
          )}
          <Button onClick={onLeave} onPointerEnter={() => setUnfolded((now) => ({ ...now, checklist: true }))}>
            <Icon name="guide" small />
            <span className={styles.unfold} data-open={unfolded.checklist}>
              <span>
                <span className={styles.wideOnly}>Onboarding checklist</span>
                <span className={styles.shortOnly}>Checklist</span>
              </span>
            </span>
          </Button>
        </div>
        {!connected && (
          <Button variant="primary" loading={connecting} onClick={onConnect}>
            {connecting ? 'Connecting' : 'Connect channel'}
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

  return (
    <AppShell current="inbox" onConnect={connected || connecting ? undefined : onConnect} done={guideDone} banner={practiceBar}>
      {prompting && (
        <ConnectPrompt
          onConnect={() => {
            setPrompting(false);
            onConnect();
          }}
          onClose={() => setPrompting(false)}
        />
      )}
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
          {!connected && !connecting && (
            <div className={styles.foldersEnd}>
              <Button onClick={onConnect}>
                <Icon name="link" small />
                Connect channel
              </Button>
            </div>
          )}
        </section>

        <section className={styles.chats} aria-label="Chats">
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
                    if (view === 'chats') show('chat');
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
            onBack={() => show('chats')}
            controls={
              <>
                {stageMenu}
                <span className={styles.push} />
                {ownerMenu}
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
    </AppShell>
  );
}
