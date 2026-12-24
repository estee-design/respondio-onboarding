import { useEffect, useState } from 'react';
import { AppShell } from '../screens/AppShell';
import { Guide } from '../screens/improved-step/Guide';
import { Sandbox } from '../screens/improved-step/Sandbox';
import { Setup } from '../screens/improved-step/Setup';
import { Welcome } from '../screens/improved-step/Welcome';
import { ConnectWhatsApp } from '../screens/second-screen/ConnectWhatsApp';

const screens = ['welcome', 'guide', 'sandbox', 'setup', 'connect'] as const;
type Screen = (typeof screens)[number];

const readScreen = (): Screen => {
  const name = window.location.hash.slice(1);
  return screens.find((screen) => screen === name) ?? 'welcome';
};

/** The address keeps the current screen, so refresh and Back work. */
export function App() {
  const [screen, setScreen] = useState<Screen>(readScreen);
  const [practised, setPractised] = useState(false);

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

  const go = (next: Screen) => () => {
    window.location.hash = next;
  };

  if (screen === 'sandbox') {
    return <Sandbox onConnect={go('setup')} onLeave={go('guide')} onFinish={() => setPractised(true)} />;
  }
  if (screen === 'setup' || screen === 'connect') {
    return (
      <AppShell current="settings">
        {screen === 'setup' ? (
          <Setup onBack={go('sandbox')} onConnect={go('connect')} />
        ) : (
          <ConnectWhatsApp onBack={go('setup')} onDone={go('sandbox')} />
        )}
      </AppShell>
    );
  }
  return (
    <>
      <Guide practised={practised} onOpenSandbox={go('sandbox')} onConnect={go('setup')} />
      {screen === 'welcome' && <Welcome onOpenSandbox={go('sandbox')} onClose={go('guide')} />}
    </>
  );
}
