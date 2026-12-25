import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Button, Icon, Select, Tag, TextField, type IconName } from '../../components';
import styles from '../layout.module.css';
import { stages, team } from './sampleChats';

/** What opens inside the last three steps of Respond.io's checklist. The pictures are drawn with made-up chats. */

const Stage = ({ emoji, name }: { emoji: string; name: string }) => (
  <li>
    <Tag emoji={emoji}>{name}</Tag>
  </li>
);

export const LifecycleStages = () => (
  <div className={styles.stageBox}>
    <div>
      <p className={styles.heading}>Lifecycle Stages</p>
      <p className={styles.hint}>Organize and track Contacts through key stages of their journey.</p>
      <ul className={styles.stages}>
        {stages.map((stage) => (
          <Stage key={stage.name} {...stage} />
        ))}
      </ul>
    </div>
    <div>
      <p className={styles.heading}>Lost Stages</p>
      <p className={styles.hint}>Track where Contacts go after exiting your sales process.</p>
      <ul className={styles.stages}>
        <Stage emoji="🧊" name="Cold Lead" />
      </ul>
    </div>
  </div>
);

export const LifecyclePicture = () => (
  <div className={styles.crowd}>
    <p>Hi, can you tell me more about your membership plan?</p>
    <span>👨🏻</span>
    <p>Is there a discount on bulk orders?</p>
    <span>🧑🏽‍🦰</span>
    <p>Hello, can I book a visit for Friday, 5 PM?</p>
    <span>👩🏻</span>
    <p>I wanted to share feedback about my table.</p>
    <span>🧔🏼</span>
    <p>May I speak to someone about delivery?</p>
    <span className={styles.crowdPlay}>
      <Icon name="play" />
    </span>
  </div>
);

const benefits: { icon: IconName; text: string }[] = [
  { icon: 'chats', text: 'Replies to messages instantly, 24/7' },
  { icon: 'update', text: 'Updates Lifecycle Stages and Contact fields automatically' },
  { icon: 'people', text: 'Assigns conversations to other agents, teams and AI Agents' },
  { icon: 'guide', text: 'Answers questions from uploaded business information' },
];

export const AgentBenefits = () => (
  <ul className={styles.benefits}>
    {benefits.map(({ icon, text }) => (
      <li key={text}>
        <Icon name={icon} tile="purple" />
        {text}
      </li>
    ))}
  </ul>
);

const MenuRow = ({ mark, children }: { mark: ReactNode; children: ReactNode }) => (
  <p>
    <span className={styles.agentMark}>{mark}</span>
    {children}
  </p>
);

/** The assignee menu of the Inbox, open on its AI Agents. */
export const AgentPicture = () => (
  <div className={styles.agentScene}>
    <div className={styles.agentWindow}>
      <div className={styles.agentTop}>
        Farid
        <Icon name="down" small />
      </div>
      <div className={styles.agentChat}>
        <p className={styles.agentDay}>Today</p>
        <p className={styles.agentMessage}>Hi! What is included in the Beginner Spanish Course?</p>
      </div>
      <div className={styles.agentMenu}>
        <p className={styles.agentSearch}>
          <Icon name="search" small />
          Search
        </p>
        <p className={styles.agentHeading}>
          AI Agents <span>Beta</span>
        </p>
        {['AI Agent', 'AI Sales', 'AI Support'].map((name) => (
          <MenuRow key={name} mark={<Icon name="ai" small />}>
            {name}
          </MenuRow>
        ))}
        <hr />
        <MenuRow mark="Y">Assign to me</MenuRow>
        <MenuRow mark={<Icon name="close" small />}>Unassign</MenuRow>
        {team.slice(1).map(({ name, initials }) => (
          <MenuRow key={name} mark={initials}>
            {name}
          </MenuRow>
        ))}
        <span className={styles.agentPointer}>
          <Icon name="pointer" />
        </span>
      </div>
    </div>
  </div>
);

/** The access levels of Respond.io. */
const levels = ['Owner', 'Manager', 'Agent'];

/** The browser accepts "name@company", but an invite needs a full address such as "name@company.com". */
const isEmail = (input: HTMLInputElement) => input.validity.valid && /@.+\../.test(input.value);

/** Invite is on once both fields are filled in. The email is only checked on Invite, so nobody sees an error while typing. */
function InviteRow({ number, focus, onInvite }: { number: number; focus: boolean; onInvite: () => void }) {
  const email = useRef<HTMLInputElement>(null);
  const [filled, setFilled] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [level, setLevel] = useState('');
  const ready = filled && level !== '';
  useEffect(() => {
    if (focus) email.current?.focus();
  }, [focus]);
  return (
    <form
      className={styles.invite}
      aria-label={`Teammate ${number}`}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!ready || !email.current) return;
        if (isEmail(email.current)) onInvite();
        else {
          setWrong(true);
          email.current.focus();
        }
      }}
    >
      <TextField
        ref={email}
        label="Email Address"
        type="email"
        placeholder="Email"
        autoComplete="off"
        required
        error={wrong ? 'Enter a full email address, like name@company.com' : undefined}
        onChange={({ target }) => {
          setFilled(target.value.trim() !== '');
          if (target.value.trim() === '' || isEmail(target)) setWrong(false);
        }}
      />
      <Select label="Access Level" placeholder="Select access level" options={levels} value={level} onChange={setLevel} />
      <span className={styles.besideFields}>
        <Button type="submit" variant="primary" disabled={!ready} aria-label={`Invite teammate ${number}`}>
          Invite
        </Button>
      </span>
    </form>
  );
}

const firstRows = 4;

export function InviteTeammates({ onInvite, onConfigure }: { onInvite: () => void; onConfigure: () => void }) {
  const [rows, setRows] = useState(firstRows);
  return (
    <div className={styles.invites}>
      <p className={styles.text}>
        Add teammates to Respond.io to boost productivity and ensure no conversation is missed. Assign roles and access
        levels to keep data secure and workflows organized.{' '}
        <a href="https://respond.io/help/workspace-settings/users" target="_blank" rel="noreferrer">
          Learn more about Workspace roles<span className={styles.spoken}> (opens in a new tab)</span>
        </a>
      </p>
      {Array.from({ length: rows }, (_, index) => (
        <InviteRow key={index} number={index + 1} focus={index >= firstRows && index === rows - 1} onInvite={onInvite} />
      ))}
      <Button onClick={() => setRows(rows + 1)}>
        <Icon name="add" small />
        Add more
      </Button>
      <Button variant="link" onClick={onConfigure}>
        Configure Workspace Users
      </Button>
    </div>
  );
}
