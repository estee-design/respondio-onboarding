import type { ReactNode } from 'react';
import styles from './layout.module.css';

const paths = {
  guide: <path d="M10 5.5C8.5 4 6 3.5 3 3.5v11c3 0 5.5.5 7 2 1.5-1.5 4-2 7-2v-11c-3 0-5.5.5-7 2Zm0 0v11" />,
  dashboard: <path d="M3 3h6v8H3zM12 3h5v5h-5zM3 14h6v3H3zM12 11h5v6h-5z" />,
  inbox: <path d="M3 11l2-7h10l2 7v5H3zM3 11h4l1 2h4l1-2h4" />,
  contacts: <path d="M3 3h14v14H3zM10 10a2 2 0 100-4 2 2 0 000 4ZM6 14c.6-1.6 2-2.5 4-2.5s3.4.9 4 2.5" />,
  agent: <path d="M4 5h12v11H4zM10 5V2.5M8 9v1M12 9v1M7.5 12.5c1.5 1 3.5 1 5 0" />,
  broadcast: <path d="M3 8v4h3l6 4V4L6 8zM15 7c1.3 1.5 1.3 4.5 0 6" />,
  workflow: <path d="M8 3h4v4H8zM3 13h4v4H3zM13 13h4v4h-4zM10 7v3M5 13v-3h10v3" />,
  reports: <path d="M3 3h14v14H3zM7 14v-3M10 14V6M13 14V9" />,
  settings: (
    <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5ZM10 2.5v2.5M10 15v2.5M2.5 10H5M15 10h2.5M4.7 4.7l1.8 1.8M13.5 13.5l1.8 1.8M4.7 15.3l1.8-1.8M13.5 6.5l1.8-1.8" />
  ),
  link: <path d="M8.5 11.5l3-3M9 6l1.5-1.5a3.2 3.2 0 014.5 4.5L13.5 10.5M11 14l-1.5 1.5a3.2 3.2 0 01-4.5-4.5L6.5 9.5" />,
  play: <path d="M7 4.5v11l9-5.5z" fill="currentColor" />,
  close: <path d="M5 5l10 10M15 5L5 15" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

/** Always decorative: the text beside it, or the link around it, carries the name. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={styles.icon}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
