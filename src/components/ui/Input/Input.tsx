import clsx from 'clsx';
import type { InputHTMLAttributes } from 'react';
import styles from './Input.module.scss';

type InputProps = {
  label?: string;
  error?: string;
  fullWidth?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;

const Input = ({ label, error, fullWidth = false, className, id, ...rest }: InputProps) => (
  <div className={clsx(styles.wrapper, fullWidth && styles.fullWidth)}>
    {label && (
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
    )}
    <input id={id} className={clsx(styles.root, error && styles.error, className)} {...rest} />
    {error && <span className={styles.errorText}>{error}</span>}
  </div>
);

export default Input;
