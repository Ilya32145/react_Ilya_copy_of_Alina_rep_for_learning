import clsx from 'clsx';
import type { TextareaHTMLAttributes } from 'react';
import styles from './Textarea.module.scss';

type TextareaProps = {
  label?: string;
  error?: string;
  fullWidth?: boolean;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = ({ label, error, fullWidth = false, className, id, ...rest }: TextareaProps) => (
  <div className={clsx(styles.wrapper, fullWidth && styles.fullWidth)}>
    {label && (
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
    )}
    <textarea id={id} className={clsx(styles.root, error && styles.error, className)} {...rest} />
    {error && <span className={styles.errorText}>{error}</span>}
  </div>
);

export default Textarea;
