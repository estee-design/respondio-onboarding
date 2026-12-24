import styles from './OptionCard.module.css';

export interface OptionCardProps {
  title: string;
  /** One line that helps someone choose. */
  detail?: string;
  /** One or two letters shown in a circle, for people and conversations. */
  initials?: string;
  /** A short label on the right, such as a time or "Popular". */
  meta?: string;
  selected?: boolean;
  disabled?: boolean;
  /** `compact` for lists inside a panel. */
  size?: 'regular' | 'compact';
  onSelect?: () => void;
}

/** One choice in a group. Label the group with `role="group"` and `aria-labelledby`. */
export function OptionCard({
  title,
  detail,
  initials,
  meta,
  selected = false,
  disabled = false,
  size = 'regular',
  onSelect,
}: OptionCardProps) {
  return (
    <button
      type="button"
      className={`${styles.card} ${styles[size]}`}
      aria-pressed={selected}
      disabled={disabled}
      onClick={onSelect}
    >
      {initials ? (
        <span className={styles.initials} aria-hidden="true">
          {initials}
        </span>
      ) : (
        <span className={styles.radio} aria-hidden="true" />
      )}
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        {detail && <span className={styles.detail}>{detail}</span>}
      </span>
      {meta && <span className={styles.meta}>{meta}</span>}
    </button>
  );
}
