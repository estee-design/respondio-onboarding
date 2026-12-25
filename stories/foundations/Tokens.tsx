import { useEffect, useRef, useState } from 'react';
import tokensCss from '../../tokens/tokens.css?raw';
import styles from './tokens.module.css';

/** Token names come from tokens.css itself, so this page cannot fall out of date. */
const names = (prefix: string) => [
  ...new Set([...tokensCss.matchAll(/^\s*(--[\w-]+):/gm)].map((match) => match[1]).filter((name) => name.startsWith(prefix))),
];

const valueOf = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** Applies a token chosen at run time, which a stylesheet cannot do. */
function Sample({ token, property, text }: { token: string; property: string; text?: string }) {
  const element = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    element.current?.style.setProperty(property, `var(${token})`);
  }, [token, property]);
  return (
    <span ref={element} className={text ? styles.word : styles[property]} aria-hidden={text ? undefined : true}>
      {text}
    </span>
  );
}

function TokenList({ prefix, property, text }: { prefix: string; property: string; text?: string }) {
  const [list] = useState(() => names(prefix).map((name) => ({ name, value: valueOf(name) })));
  return (
    <ul className={styles.tokens}>
      {list.map(({ name, value }) => (
        <li key={name} className={styles.token}>
          <Sample token={name} property={property} text={text} />
          <span>
            <code>{name.slice(2)}</code>
            <span className={styles.value}>{value}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export const Colours = () => <TokenList prefix="--color-" property="background" />;
export const Spacing = () => <TokenList prefix="--space-" property="width" />;
export const Corners = () => <TokenList prefix="--radius-" property="border-radius" />;
export const Shadows = () => <TokenList prefix="--shadow-" property="box-shadow" />;
export const TextSizes = () => <TokenList prefix="--font-size-" property="font-size" text="Connect WhatsApp" />;
export const TextWeights = () => <TokenList prefix="--font-weight-" property="font-weight" text="Connect WhatsApp" />;
