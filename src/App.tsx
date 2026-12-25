import { useEffect, useState } from 'react';
import { AppShell } from '../screens/AppShell';
import { ChannelPage } from '../screens/ChannelPage';
import { Guide } from '../screens/improved-step/Guide';
import { Sandbox, startingPractice } from '../screens/improved-step/Sandbox';
import { Welcome } from '../screens/improved-step/Welcome';
import { ConnectWhatsApp } from '../screens/second-screen/ConnectWhatsApp';

const screens = ['welcome', 'guide', 'inbox', 'connect'] as const;
type Screen = (typeof screens)[number];

const readScreen = (): Screen => {
  const name = window.location.hash.slice(1);
  return screens.find((screen) => screen === name) ?? 'welcome';
};

/** The address keeps the current screen, so refresh and Back work. */
export function App() {
  const [screen, setScreen] = useState<Screen>(readScreen);
  const [practised, setPractised] = useState(false);
  const [connected, setConnected] = useState(false);
  const [practice, setPractice] = useState(startingPractice);
  /** The last area people were in, so Back in the connection steps returns them there. */
  const [cameFrom, setCameFrom] = useState<'guide' | 'inbox'>(readScreen() === 'inbox' ? 'inbox' : 'guide');
  const guideDone = Number(practised) + Number(connected);
  const [seen, setSeen] = useState({ practised: false, connected: false });
  const onGuide = screen === 'welcome' || screen === 'guide';

  useEffect(() => {
    const onChange = () => {
      const next = readScreen();
      setScreen(next);
      if (next === 'guide' || next === 'inbox') setCameFrom(next);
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

  if (screen === 'inbox') {
    return (
      <Sandbox
        practice={practice}
        onPractice={setPractice}
        guideDone={guideDone}
        connected={connected}
        onConnect={go('connect')}
        onLeave={go('guide')}
        onFinish={() => setPractised(true)}
      />
    );
  }
  if (screen === 'connect') {
    return (
      <AppShell current="connect" done={guideDone} connected={connected}>
        <ChannelPage>
          <ConnectWhatsApp
            connected={connected}
            from={cameFrom}
            onBack={go(cameFrom)}
            onConnected={() => {
              setConnected(true);
              // The guide does not start by itself in a connected Inbox.
              setPractice((now) => ({ ...now, guiding: false }));
            }}
            onDone={go('inbox')}
          />
        </ChannelPage>
      </AppShell>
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
        onConnect={go('connect')}
      />
      {screen === 'welcome' && <Welcome onOpenSandbox={go('inbox')} onClose={go('guide')} />}
    </>
  );
}
