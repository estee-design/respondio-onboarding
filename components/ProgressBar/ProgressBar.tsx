import styles from './ProgressBar.module.css';

export interface ProgressBarProps {
  value: number;
  max: number;
  /** What the bar counts, for screen readers. Leave it out when text nearby already says it. */
  label?: string;
  /** `small` fits under an icon. */
  size?: 'small' | 'regular';
}

export function ProgressBar({ value, max, label, size = 'regular' }: ProgressBarProps) {
  return <progress className={`${styles.bar} ${styles[size]}`} value={value} max={max} aria-label={label} aria-hidden={!label} />;
}
