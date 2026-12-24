import { useEffect, useRef, useState } from 'react';
import styles from './gallery.module.css';
import { pages } from './pages';

const groups = [...new Set(pages.map((page) => page.group))];

const readPage = () => pages.find((page) => page.id === window.location.hash.slice(1)) ?? pages[0];

/** A browsable view of every component and token. The address keeps the open page, so it can be shared. */
export function Gallery() {
  const [page, setPage] = useState(readPage);
  const [search, setSearch] = useState('');
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const onChange = () => {
      setPage(readPage());
      window.scrollTo(0, 0);
      title.current?.focus({ preventScroll: true });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const term = search.trim().toLowerCase();
  const found = pages.filter((item) =>
    [item.title, item.group, item.summary, ...item.sections.flatMap((section) => [section.title, section.text])]
      .join(' ')
      .toLowerCase()
      .includes(term),
  );

  return (
    <div className={styles.shell}>
      <header className={styles.top}>
        <p className={styles.brand}>Components</p>
        <a href="/">Prototype</a>
        <a href="/storybook/index.html">Storybook</a>
      </header>

      <nav className={styles.side} aria-label="Components">
        <input
          type="search"
          className={styles.search}
          aria-label="Search components"
          placeholder="Search components"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className={styles.groups}>
          {groups.map((group) => {
            const items = found.filter((item) => item.group === group);
            if (!items.length) return null;
            return (
              <div key={group} className={styles.group}>
                <h2 className={styles.groupName}>{group}</h2>
                <ul className={styles.links}>
                  {items.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={styles.link}
                        aria-current={item.id === page.id ? 'page' : undefined}
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p className={styles.none} role="status">
          {found.length === 0 && 'Nothing matches. Try another word.'}
        </p>
      </nav>

      <main className={styles.main}>
        <div className={styles.intro}>
          <h1 ref={title} className={styles.title} tabIndex={-1}>
            {page.title}
          </h1>
          <p className={styles.muted}>{page.summary}</p>
          {page.avoid && <p className={styles.muted}>{page.avoid}</p>}
        </div>
        {page.sections.map((section) => (
          <section key={section.title} className={styles.section} aria-label={section.title}>
            <h2 className={styles.heading}>{section.title}</h2>
            <p className={styles.muted}>
              {section.text}
              {section.tokens && (
                <>
                  {' '}
                  Tokens: <code>{section.tokens}</code>
                </>
              )}
            </p>
            <div className={styles.panel}>{section.example}</div>
          </section>
        ))}
      </main>
    </div>
  );
}
