import { Button, Dialog, Icon } from '../../components';
import styles from '../layout.module.css';

/** A small chat, drawn rather than captured: an AI Agent answers, and calls are one press away. */
export const PromptPicture = () => (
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
);

/** Shown once after the guide, when people know what the Inbox does: what connecting a channel adds. */
export function ConnectPrompt({ onConnect, onClose }: { onConnect: () => void; onClose: () => void }) {
  return (
    <Dialog
      look="dark"
      title="Ready for real customers?"
      emoji="🚀"
      picture={<PromptPicture />}
      actions={
        <>
          <Button variant="quiet" onDark onClick={onClose}>
            Maybe later
          </Button>
          <Button variant="primary" onClick={onConnect}>
            Connect channel
          </Button>
        </>
      }
      onClose={onClose}
    >
      Connect a channel to chat with your own customers and unlock more, like <strong>calls</strong> and{' '}
      <strong>AI Agents</strong>.
    </Dialog>
  );
}
