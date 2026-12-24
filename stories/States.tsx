import { useEffect, useRef, type ReactNode } from 'react';
import styles from './stories.module.css';

/** Shows several states side by side, each with its name. */
export const States = ({ children, wide = false }: { children: ReactNode; wide?: boolean }) => (
  <div className={wide ? styles.wideStates : styles.states}>{children}</div>
);

interface StateProps {
  name: string;
  /** Forces a style that otherwise only shows while someone uses the control. */
  look?: 'hover' | 'active' | 'focus-visible';
  children: ReactNode;
}

export function State({ name, look, children }: StateProps) {
  const example = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // The class goes on the control itself, because components do not accept `className`.
    if (look) example.current?.firstElementChild?.classList.add(`pseudo-${look}`);
  }, [look]);
  return (
    <div className={styles.state}>
      <p className={styles.stateName}>{name}</p>
      <div ref={example}>{children}</div>
    </div>
  );
}
