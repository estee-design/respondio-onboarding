import { Button, ChannelIcon, ChecklistItem, Icon, ProgressBar, type ChannelName } from '../../components';
import { AppShell, guideSteps } from '../AppShell';
import { PhoneMenu } from '../PhoneMenu';
import styles from '../layout.module.css';
import { AgentBenefits, AgentPicture, InviteTeammates, LifecyclePicture, LifecycleStages } from './GuideExtras';

const channels: ChannelName[] = [
  'whatsapp',
  'messenger',
  'tiktok',
  'wechat',
  'instagram',
  'telegram',
  'line',
  'viber',
  'email',
];

export interface GuideProps {
  /** True once the practice tasks are finished. */
  practised: boolean;
  /** What people saw last time. The bar and the tick start there, then catch up. */
  seen: boolean;
  /** True once people press Got it! on the Lifecycle step. */
  learned: boolean;
  onOpenSandbox: () => void;
  /** Opens the practice Inbox from the start again. */
  onPractiseAgain: () => void;
  onConnect: () => void;
  onLearned: () => void;
  /** Makes a button say that its feature is not in this prototype. */
  notHere: (what: string) => () => void;
}

/** Respond.io's onboarding guide, with a practice customer added before connecting a channel. */
export function Guide({ practised, seen, learned, onOpenSandbox, onPractiseAgain, onConnect, onLearned, notHere }: GuideProps) {
  const done = Number(practised) + Number(learned);
  return (
    <AppShell current="guide" done={done}>
      <main className={styles.guidePage}>
        <div className={styles.guideTop}>
          <h1 className={styles.title} tabIndex={-1}>
            <span aria-hidden="true">👋 </span>Hello! Let’s get started.
          </h1>
          <PhoneMenu current="guide" done={done} />
          <div className={styles.progress}>
            <ProgressBar label="Steps done" value={Number(seen) + Number(learned)} max={guideSteps} />
            <span>{done} of {guideSteps}</span>
          </div>
        </div>
        <ol className={styles.list}>
          <ChecklistItem
            step={1}
            status={practised ? 'done' : 'current'}
            ticked={seen}
            title="Answer a practice customer"
            detail="Answer a sample chat and try the main Inbox tools. No phone number or Meta account needed."
            action={
              <Button variant={practised ? 'secondary' : 'primary'} onClick={practised ? onPractiseAgain : onOpenSandbox}>
                {practised && <Icon name="play" small />}
                {practised ? 'Practise again' : 'Explore now'}
              </Button>
            }
            picture={
              <div className={styles.scene}>
                <p>Is the rattan lamp available?</p>
                <p>Yes, we have two left!</p>
                <p>Great, how do I pay?</p>
              </div>
            }
          />
          <ChecklistItem
            step={2}
            status={practised ? 'current' : 'todo'}
            title="Connect Channels to unify messaging and calls"
            detail="Chat and call customers from apps like WhatsApp, Messenger, and TikTok, connected as Channels in one unified inbox."
            action={
              <Button variant={practised ? 'primary' : 'secondary'} onClick={onConnect}>
                Connect Channel
              </Button>
            }
            picture={
              <div className={styles.orbit}>
                <span className={styles.orbitCentre}>
                  <Icon name="ticks" />
                </span>
                {channels.map((name) => (
                  <span key={name} className={styles.orbitItem}>
                    <ChannelIcon name={name} />
                  </span>
                ))}
              </div>
            }
          />
          <ChecklistItem
            step={3}
            status={learned ? 'done' : 'todo'}
            title="Learn how Lifecycle helps turn potential buyers into customers"
            detail="Track and manage your customers throughout every stage of your sales process. We’ve set up default Lifecycle Stages to help you get started."
            action={
              <>
                {!learned && (
                  <Button variant="primary" onClick={onLearned}>
                    Got it!
                  </Button>
                )}
                <Button onClick={notHere('Customizing Lifecycle')}>Customize Lifecycle</Button>
              </>
            }
            picture={<LifecyclePicture />}
          >
            <LifecycleStages />
          </ChecklistItem>
          <ChecklistItem
            step={4}
            title="Set up AI Agents to lighten your team’s workload"
            action={
              <Button variant="ai" onClick={notHere('Setting up an AI Agent')}>
                <Icon name="ai" />
                Set up AI Agent
              </Button>
            }
            picture={<AgentPicture />}
            pictureSize="wide"
          >
            <AgentBenefits />
          </ChecklistItem>
          <ChecklistItem step={5} title="Invite teammates to collaborate on chats">
            <InviteTeammates onInvite={notHere('Inviting teammates')} onConfigure={notHere('Managing Workspace Users')} />
          </ChecklistItem>
        </ol>
      </main>
    </AppShell>
  );
}
