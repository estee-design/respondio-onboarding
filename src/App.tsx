import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Toast } from '../components';
import { Guide } from '../screens/improved-step/Guide';
import { Sandbox, startingPractice } from '../screens/improved-step/Sandbox';
import { Welcome } from '../screens/improved-step/Welcome';

const screens = ['welcome', 'guide', 'inbox'] as const;
type Screen = (typeof screens)[number];

const readScreen = (): Screen => {
  const name = window.location.hash.slice(1);
  return screens.find((screen) => screen === name) ?? 'welcome';
};

/** The address keeps the current screen, so refresh and Back work. */
export function App() {
  const [screen, setScreen] = useState<Screen>(readScreen);
  const [practised, setPractised] = useState(false);
  const [learned, setLearned] = useState(false);
  const [practice, setPractice] = useState(startingPractice);
  const [seen, setSeen] = useState(false);
  const [notice, setNotice] = useState({ count: 0, text: '' });
  const onGuide = screen === 'welcome' || screen === 'guide';

  useEffect(() => {
    const onChange = () => {
      setScreen(readScreen());
      setNotice({ count: 0, text: '' });
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  // Wait for the new screen, then let screen readers start at its title.
  useEffect(() => {
    if (window.location.hash && screen !== 'welcome') document.querySelector('h1')?.focus();
  }, [screen]);

  // Show the old progress for a moment, so people see the bar fill and the tick turn green when they come back to the guide.
  useEffect(() => {
    if (!onGuide) return;
    const timer = window.setTimeout(() => setSeen(practised), 150);
    return () => window.clearTimeout(timer);
  }, [onGuide, practised]);

  const go = (next: Screen) => () => {
    window.location.hash = next;
  };

  /** These buttons belong to the real product but are outside this prototype, so they say so. Pressing again starts the message over. */
  const notHere = (what: string) => () => setNotice(({ count }) => ({ count: count + 1, text: `${what} is not in this prototype.` }));
  const connect = notHere('Connecting a channel');

  return (
    <>
      {screen === 'inbox' ? (
        <Sandbox
          practice={practice}
          onPractice={setPractice}
          guideDone={Number(practised) + Number(learned)}
          onConnect={connect}
          onFinish={() => setPractised(true)}
        />
      ) : (
        <Guide
          practised={practised}
          seen={seen}
          learned={learned}
          onOpenSandbox={() => {
            // Also the way back to a skipped guide, which goes on at the first task that is not done.
            setPractice((now) => ({ ...now, guiding: true }));
            go('inbox')();
          }}
          onPractiseAgain={() => {
            setPractice(startingPractice());
            go('inbox')();
          }}
          onConnect={connect}
          onLearned={() => setLearned(true)}
          notHere={notHere}
        />
      )}
      {screen === 'welcome' && <Welcome onOpenSandbox={go('inbox')} onClose={go('guide')} />}
      <Toast {...notice} />
      <Analytics />
    </>
  );
}
