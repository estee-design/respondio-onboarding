import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { CoachMark, type CoachMarkProps } from '../CoachMark/CoachMark';
import { Icon } from '../Icon/Icon';
import styles from './Conversation.module.css';

export interface Message {
  id: string;
  /** `system` is for events in the chat, such as a new assignee. */
  from: 'customer' | 'team' | 'system';
  text: string;
  time: string;
}

export interface ConversationProps {
  contactName: string;
  /** Where the customer is writing from, such as "WhatsApp". */
  channel: string;
  /** Shown under the name instead of the channel, for example to say that this is a practice chat. */
  note?: string;
  /** The mark of the channel, shown on the customer's circle and in the reply box. */
  channelIcon?: ReactNode;
  /** Adds a back arrow on phones, where the chat list is a separate view. */
  onBack?: () => void;
  /** Controls for this chat, shown at the right of the header. */
  controls?: ReactNode;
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
  channelIcon,
  onBack,
  controls,
  messages,
  typing = false,
  suggestedReply,
  disabled = false,
  guide,
  onSend,
}: ConversationProps) {
  const [draft, setDraft] = useState('');
  // Messages that were already here stay still. Only new ones move.
  const [firstCount] = useState(messages.length);
  const id = useId();
  const log = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages.length, typing]);

  const avatar = (
    <span className={styles.avatar} aria-hidden="true">
      {contactName.charAt(0)}
      {channelIcon && <span className={styles.badge}>{channelIcon}</span>}
    </span>
  );

  const send = (event?: FormEvent) => {
    event?.preventDefault();
    const text = draft.trim();
    if (!text || disabled) return;
    onSend?.(text);
    setDraft('');
    // Send turns itself off once the box is empty, which would drop keyboard focus.
    box.current?.focus({ preventScroll: true });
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
        {onBack && (
          <span className={styles.back}>
            <Button variant="quiet" aria-label="Back to chats" onClick={onBack}>
              <Icon name="back" />
            </Button>
          </span>
        )}
        {avatar}
        <div className={styles.who}>
          <h2 id={`${id}-name`} className={styles.name}>
            {contactName}
          </h2>
          <p className={styles.note}>
            {note ?? channel}
          </p>
        </div>
        {controls && <div className={styles.controls}>{controls}</div>}
      </header>

      <div ref={log} className={styles.log} role="log" aria-label={`Messages with ${contactName}`} tabIndex={0}>
        {messages.length === 0 && !typing && <p className={styles.empty}>No messages yet</p>}
        {messages.length > 0 && <p className={styles.day}>Today</p>}
        {messages.map((message, index) =>
          message.from === 'system' ? (
            <p key={message.id} className={`${styles.system} ${index >= firstCount ? styles.fresh : ''}`}>
              {message.text}
            </p>
          ) : (
            <div
              key={message.id}
              className={`${styles.message} ${styles[message.from]} ${index >= firstCount ? styles.fresh : ''}`}
            >
              {message.from === 'customer' && avatar}
              <p className={styles.bubble} title={message.time}>
                <span className={styles.sender}>{message.from === 'team' ? 'You: ' : `${contactName}: `}</span>
                {message.text}
                <span className={styles.sender}> ({message.time})</span>
              </p>
              {message.from === 'team' && (
                <span className={styles.avatar} aria-hidden="true">
                  Y
                </span>
              )}
            </div>
          ),
        )}
        {typing && (
          <p className={`${styles.typing} ${styles.fresh}`}>
            {contactName} is typing
            <span className={styles.dots} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </p>
        )}
      </div>

      <div className={styles.reply}>
        <CoachMark open={false} title="" {...guide}>
          <form className={styles.composer} onSubmit={send}>
            <label htmlFor={`${id}-reply`} className={styles.sender}>
              Reply to {contactName}
            </label>
            <div className={styles.bar}>
              <span className={styles.via}>
                {channelIcon && <span className={styles.mark}>{channelIcon}</span>}
                {channel}
              </span>
              {suggestedReply && !draft && !disabled && (
                <Button
                  variant="quiet"
                  onClick={() => {
                    setDraft(suggestedReply);
                    box.current?.focus();
                  }}
                >
                  <Icon name="sparkle" small />
                  Use a suggested reply
                </Button>
              )}
            </div>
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
            <div className={styles.send}>
              <Button variant="primary" type="submit" disabled={disabled || !draft.trim()}>
                Send
                <Icon name="send" small />
              </Button>
            </div>
          </form>
        </CoachMark>
      </div>
    </section>
  );
}
