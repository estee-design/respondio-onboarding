import { useEffect, useState } from 'react';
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
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);
  const [practice, setPractice] = useState(startingPractice);
  const guideDone = Number(practised) + Number(connected);
  const [seen, setSeen] = useState({ practised: false, connected: false });
  const onGuide = screen === 'welcome' || screen === 'guide';

  useEffect(() => {
    const onChange = () => {
      setScreen(readScreen());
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
    const timer = window.setTimeout(() => setSeen({ practised, connected }), 150);
    return () => window.clearTimeout(timer);
  }, [onGuide, practised, connected]);

  const go = (next: Screen) => () => {
    window.location.hash = next;
  };

  /** Stands in for the real connection, which this prototype does not build: the Inbox shows a sample channel after a short wait. */
  const connect = () => {
    go('inbox')();
    if (connecting || connected) return;
    setConnecting(true);
    // The guide would cover the result.
    setPractice((now) => ({ ...now, guiding: false, asked: true }));
    window.setTimeout(() => {
      setConnecting(false);
      setConnected(true);
    }, 1500);
  };

  if (screen === 'inbox') {
    return (
      <Sandbox
        practice={practice}
        onPractice={setPractice}
        guideDone={guideDone}
        connecting={connecting}
        connected={connected}
        onConnect={connect}
        onLeave={go('guide')}
        onFinish={() => setPractised(true)}
      />
    );
  }
  return (
    <>
      <Guide
        practised={practised}
        connected={connected}
        seen={seen}
        onOpenSandbox={go('inbox')}
        onPractiseAgain={() => {
          setPractice(startingPractice());
          go('inbox')();
        }}
        onConnect={connect}
      />
      {screen === 'welcome' && <Welcome onOpenSandbox={go('inbox')} onClose={go('guide')} />}
    </>
  );
}
