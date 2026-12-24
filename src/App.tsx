import { useEffect, useState } from 'react';
import { Sandbox } from '../screens/improved-step/Sandbox';
import { Setup } from '../screens/improved-step/Setup';
import { Start } from '../screens/improved-step/Start';

type Screen = 'start' | 'sandbox' | 'setup';

const readScreen = (): Screen => {
  const name = window.location.hash.slice(1);
  return name === 'sandbox' || name === 'setup' ? name : 'start';
};

/** The address keeps the current screen, so refresh and Back work. */
export function App() {
  const [screen, setScreen] = useState<Screen>(readScreen);

  useEffect(() => {
    const onChange = () => {
      setScreen(readScreen());
      window.scrollTo(0, 0);
      document.querySelector('h1')?.focus();
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const go = (next: Screen) => () => {
    window.location.hash = next;
  };

  if (screen === 'sandbox') return <Sandbox onStartTrial={go('setup')} onLeave={go('start')} />;
  if (screen === 'setup') return <Setup onBack={go('sandbox')} />;
  return <Start onOpenSandbox={go('sandbox')} />;
}
