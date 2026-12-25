import { useEffect, useRef } from 'react';
import { Button, Icon } from '../../components';
import styles from '../layout.module.css';

/** Shown once after the guide, when people know what the Inbox does: what connecting a channel adds. */
export function ConnectPrompt({ onConnect, onClose }: { onConnect: () => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  // The browser keeps focus inside, closes on Escape and hides the page behind from screen readers.
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.prompt}
      aria-labelledby="prompt-title"
      aria-describedby="prompt-text"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className={styles.promptPicture} aria-hidden="true">
        <div className={styles.miniChat}>
          <div className={styles.miniTop}>
            <span className={styles.miniFace}>A</span>
            <strong>Aisha Rahman</strong>
            <span className={styles.miniAgent}>
              <Icon name="agent" small /> AI Agent <Icon name="down" small />
            </span>
            <span className={styles.miniCall}>
              <Icon name="phone" small />
            </span>
          </div>
          <p>Do you deliver on Sundays?</p>
          <p className={styles.miniReply}>Yes, we deliver every day. Shall I book Sunday for you?</p>
          <p className={styles.miniBy}>
            <Icon name="agent" small /> AI Agent
          </p>
        </div>
      </div>
      <div className={styles.promptBody}>
        <h2 id="prompt-title" className={styles.promptTitle} tabIndex={-1} autoFocus>
          Ready for real customers?&nbsp;<span aria-hidden="true">🚀</span>
        </h2>
        <p id="prompt-text" className={styles.promptText}>
          Connect a channel to chat with your own customers and unlock more, like <strong>calls</strong> and{' '}
          <strong>AI Agents</strong>.
        </p>
        <div className={styles.promptActions}>
          <span className={styles.onDark}>
            <Button variant="quiet" onClick={onClose}>
              Maybe later
            </Button>
          </span>
          <Button variant="primary" onClick={onConnect}>
            Connect channel
          </Button>
        </div>
      </div>
      <span className={styles.promptClose}>
        <Button variant="quiet" aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </Button>
      </span>
    </dialog>
  );
}
