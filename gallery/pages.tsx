import { useState, type ReactNode } from 'react';
import { Button, ChecklistItem, CoachMark, Conversation, OptionCard, type Message } from '../components';
import styles from './gallery.module.css';
import { Colours, Sizes, Spacing, Type } from './tokens';

export interface Page {
  id: string;
  group: string;
  title: string;
  summary: string;
  /** When not to use it. */
  avoid?: string;
  sections: { title: string; text: string; tokens?: string; example: ReactNode }[];
}

const Row = ({ children }: { children: ReactNode }) => <div className={styles.row}>{children}</div>;

/** One labelled example, for states that need a name. */
const Case = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className={styles.case}>
    <p className={styles.caseName}>{name}</p>
    {children}
  </div>
);

function LoadingButton() {
  const [loading, setLoading] = useState(false);
  const start = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1500);
  };
  return (
    <Button variant="primary" loading={loading} onClick={start}>
      {loading ? 'Connecting' : 'Press to try it'}
    </Button>
  );
}

function Choices() {
  const [who, setWho] = useState('team');
  return (
    <div className={styles.stack} role="group" aria-label="Who will connect WhatsApp?">
      <OptionCard
        title="Someone on my team"
        detail="Send them what they need."
        selected={who === 'team'}
        onSelect={() => setWho('team')}
      />
      <OptionCard
        title="I will do it"
        detail="Check what you need first."
        selected={who === 'me'}
        onSelect={() => setWho('me')}
      />
      <OptionCard title="Disabled" detail="Say here why it is off." disabled />
    </div>
  );
}

function CompactChoices() {
  const [chat, setChat] = useState('AR');
  const chats = [
    { initials: 'AR', name: 'Aisha Rahman', channel: 'WhatsApp', time: '10:24' },
    { initials: 'DL', name: 'Daniel Lee', channel: 'Instagram', time: '09:51' },
  ];
  return (
    <div className={styles.stack} role="group" aria-label="Chats">
      {chats.map((item) => (
        <OptionCard
          key={item.initials}
          size="compact"
          title={item.name}
          detail={item.channel}
          initials={item.initials}
          meta={item.time}
          selected={chat === item.initials}
          onSelect={() => setChat(item.initials)}
        />
      ))}
    </div>
  );
}

function ToggleGuide() {
  const [open, setOpen] = useState(true);
  return (
    <div className={styles.guideRoom}>
      <CoachMark open={open} step={1} total={3} title="Reply here" text="All your channels arrive here.">
        <Button onClick={() => setOpen(!open)}>{open ? 'Hide the guide' : 'Show the guide'}</Button>
      </CoachMark>
    </div>
  );
}

const firstMessage: Message = {
  id: '1',
  from: 'customer',
  text: 'Hi! Is the rattan lamp available? I need two before Saturday.',
  time: '10:24',
};

function LiveConversation() {
  const [messages, setMessages] = useState([firstMessage]);
  return (
    <Conversation
      contactName="Aisha Rahman"
      channel="WhatsApp"
      note="Practice chat"
      messages={messages}
      suggestedReply={messages.length === 1 ? 'Hi Aisha! Yes, we have two left.' : undefined}
      onSend={(text) =>
        setMessages((all) => [...all, { id: String(all.length + 1), from: 'team', text, time: 'Now' }])
      }
    />
  );
}

export const pages: Page[] = [
  {
    id: 'button',
    group: 'Actions',
    title: 'Button',
    summary: 'Starts an action, such as open, save, send or go back.',
    avoid: 'Do not use it to choose one of several options. Use OptionCard.',
    sections: [
      {
        title: 'Primary',
        text: 'The one main action on a screen.',
        tokens: 'color-action, color-text-on-action',
        example: (
          <Row>
            <Button variant="primary">Open the sandbox</Button>
            <Button variant="primary" loading>
              Connecting
            </Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </Row>
        ),
      },
      {
        title: 'Secondary',
        text: 'Every other action that matters.',
        tokens: 'color-surface, color-border-strong',
        example: (
          <Row>
            <Button>Try again</Button>
            <Button loading>Copying</Button>
            <Button disabled>Disabled</Button>
          </Row>
        ),
      },
      {
        title: 'Quiet',
        text: 'Low-priority actions, such as Back or Leave.',
        tokens: 'color-action, color-action-soft on hover',
        example: (
          <Row>
            <Button variant="quiet">Back</Button>
            <Button variant="quiet" loading>
              Loading
            </Button>
            <Button variant="quiet" disabled>
              Disabled
            </Button>
          </Row>
        ),
      },
      {
        title: 'Loading',
        text: 'Shows a spinner, blocks presses and keeps keyboard focus. The label changes too.',
        example: (
          <Row>
            <LoadingButton />
          </Row>
        ),
      },
    ],
  },
  {
    id: 'option-card',
    group: 'Choices',
    title: 'OptionCard',
    summary: 'One choice in a short list where people pick one.',
    avoid: 'Do not use it to start an action, or to choose several things at once.',
    sections: [
      {
        title: 'Regular',
        text: 'For a question on a page. Select a card to see it change. The last one is disabled.',
        tokens: 'color-action, color-action-soft',
        example: <Choices />,
      },
      {
        title: 'Compact',
        text: 'For lists inside a panel, with initials and a time.',
        tokens: 'size-control, size-marker',
        example: <CompactChoices />,
      },
    ],
  },
  {
    id: 'checklist-item',
    group: 'Progress and guidance',
    title: 'ChecklistItem',
    summary: 'One step in a list done in order. It shows what is finished and what is next.',
    avoid: 'Do not use it for choices or plain bullet lists.',
    sections: [
      {
        title: 'Regular',
        text: 'Done, current and not started. Only the current step has a button.',
        tokens: 'color-success, color-success-soft, color-action',
        example: (
          <ol className={styles.stack}>
            <ChecklistItem step={1} status="done" title="Create your account" />
            <ChecklistItem
              step={2}
              status="current"
              title="Answer a practice customer"
              detail="Three quick tasks. No phone number needed."
              action={<Button variant="primary">Open the sandbox</Button>}
            />
            <ChecklistItem step={3} title="Connect your real channels" detail="When you are ready." />
          </ol>
        ),
      },
      {
        title: 'Compact',
        text: 'A one-line progress row. Keep each title to three words or fewer.',
        example: (
          <ol className={styles.row}>
            <ChecklistItem size="compact" step={1} status="done" title="Reply" />
            <ChecklistItem size="compact" step={2} status="current" title="Label" />
            <ChecklistItem size="compact" step={3} title="Assign" />
          </ol>
        ),
      },
    ],
  },
  {
    id: 'coach-mark',
    group: 'Progress and guidance',
    title: 'CoachMark',
    summary: 'Points at one real control and says what to do with it.',
    avoid: 'Do not use it for warnings or anything people must read. Never open two at once in a real screen.',
    sections: [
      {
        title: 'Above',
        text: 'The usual position. The control works whether the guide is open or closed.',
        tokens: 'color-guide, color-text-on-guide, shadow-guide',
        example: <ToggleGuide />,
      },
      {
        title: 'Left',
        text: 'For controls at the right edge. On narrow screens it moves above the control.',
        example: (
          <div className={styles.guideRoomLeft}>
            <CoachMark
              open
              placement="left"
              step={2}
              total={3}
              title="Choose Hot Lead"
              text="This customer is ready to buy."
            >
              <OptionCard size="compact" title="Hot Lead" />
            </CoachMark>
          </div>
        ),
      },
    ],
  },
  {
    id: 'conversation',
    group: 'Messaging',
    title: 'Conversation',
    summary: 'One chat with a customer, with a box to reply.',
    avoid: 'Do not use it for notes, comments or help chat.',
    sections: [
      {
        title: 'Waiting for a reply',
        text: 'Try it: use the suggested reply or write your own, then send.',
        tokens: 'color-surface-sunken, color-action-soft, size-thread',
        example: <LiveConversation />,
      },
      {
        title: 'Other states',
        text: 'Customer typing, no messages yet, and the reply box turned off.',
        example: (
          <div className={styles.cases}>
            <Case name="Customer typing">
              <Conversation contactName="Mei Tan" channel="Email" messages={[{ ...firstMessage, text: 'Could you send me a quote for 20 chairs?' }]} typing />
            </Case>
            <Case name="Empty">
              <Conversation contactName="New customer" channel="WhatsApp" messages={[]} />
            </Case>
            <Case name="Disabled">
              <Conversation contactName="Daniel Lee" channel="Instagram" messages={[{ ...firstMessage, text: 'Do you ship to Penang?' }]} disabled />
            </Case>
          </div>
        ),
      },
    ],
  },
  {
    id: 'colours',
    group: 'Foundations',
    title: 'Colours',
    summary: 'Named by what they are for. Every component uses these names, never a raw value.',
    sections: [
      { title: 'All colours', text: 'Values are read live from tokens/tokens.css.', example: <Colours /> },
    ],
  },
  {
    id: 'type',
    group: 'Foundations',
    title: 'Type',
    summary: 'Inter, in four sizes and three weights.',
    sections: [{ title: 'Sizes and weights', text: 'The title is smaller on phones.', example: <Type /> }],
  },
  {
    id: 'spacing',
    group: 'Foundations',
    title: 'Spacing and shape',
    summary: 'One scale for every gap, and one set of corners.',
    sections: [
      { title: 'Spacing', text: 'Small steps go inside groups, and large steps go between sections.', example: <Spacing /> },
      { title: 'Corners', text: 'Small for buttons, medium for choices and large for cards.', example: <Sizes /> },
    ],
  },
];
