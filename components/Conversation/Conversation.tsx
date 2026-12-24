import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Button } from '../Button/Button';
import { CoachMark, type CoachMarkProps } from '../CoachMark/CoachMark';
import styles from './Conversation.module.css';

export interface Message {
  id: string;
  from: 'customer' | 'team';
  text: string;
  time: string;
}

export interface ConversationProps {
  contactName: string;
  /** Where the customer is writing from, such as "WhatsApp". */
  channel: string;
  /** A note under the name, for example to say that this is a practice chat. */
  note?: string;
  messages: Message[];
  /** Shows that the customer is writing. */
  typing?: boolean;
  /** A reply the user can insert, edit and send. */
  suggestedReply?: string;
  /** Turns the reply box off, for example while a channel is disconnected. */
  disabled?: boolean;
  /** Points a CoachMark at the reply box. */
  guide?: Omit<CoachMarkProps, 'children'>;
  onSend?: (text: string) => void;
}

export function Conversation({
  contactName,
  channel,
  note,
  messages,
  typing = false,
  suggestedReply,
  disabled = false,
  guide,
  onSend,
}: ConversationProps) {
  const [draft, setDraft] = useState('');
  const id = useId();
  const log = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages.length, typing]);

  const send = (event?: FormEvent) => {
    event?.preventDefault();
    const text = draft.trim();
    if (!text || disabled) return;
    onSend?.(text);
    setDraft('');
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send();
    }
  };

  return (
    <section className={styles.conversation} aria-labelledby={`${id}-name`}>
      <header className={styles.header}>
        <span className={styles.avatar} aria-hidden="true">
          {contactName.charAt(0)}
        </span>
        <div>
          <h2 id={`${id}-name`} className={styles.name}>
            {contactName}
          </h2>
          <p className={styles.note}>
            {channel}
            {note && `. ${note}`}
          </p>
        </div>
      </header>

      <div ref={log} className={styles.log} role="log" aria-label={`Messages with ${contactName}`} tabIndex={0}>
        {messages.length === 0 && !typing && <p className={styles.empty}>No messages yet</p>}
        {messages.map((message) => (
          <div key={message.id} className={`${styles.message} ${styles[message.from]}`}>
            <p className={styles.bubble}>
              <span className={styles.sender}>{message.from === 'team' ? 'You: ' : `${contactName}: `}</span>
              {message.text}
            </p>
            <span className={styles.time}>{message.time}</span>
          </div>
        ))}
        {typing && <p className={styles.typing}>{contactName} is typing…</p>}
      </div>

      <CoachMark open={false} title="" {...guide}>
        <form className={styles.composer} onSubmit={send}>
          <label htmlFor={`${id}-reply`} className={styles.sender}>
            Reply to {contactName}
          </label>
          <textarea
            id={`${id}-reply`}
            ref={box}
            rows={2}
            className={styles.box}
            placeholder={disabled ? 'Connect a channel to reply' : 'Write a reply'}
            value={draft}
            disabled={disabled}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <div className={styles.actions}>
            {suggestedReply && !draft && !disabled && (
              <Button
                variant="quiet"
                onClick={() => {
                  setDraft(suggestedReply);
                  box.current?.focus();
                }}
              >
                Use a suggested reply
              </Button>
            )}
            <span className={styles.send}>
              <Button variant="primary" type="submit" disabled={disabled || !draft.trim()}>
                Send
              </Button>
            </span>
          </div>
        </form>
      </CoachMark>
    </section>
  );
}
