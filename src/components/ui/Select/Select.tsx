import clsx from 'clsx';
import type { SelectHTMLAttributes } from 'react';
import styles from './Select.module.scss';

export type SelectOption = { label: string; value: string | number; disabled?: boolean };
type SelectProps = {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  fullWidth?: boolean;
} & SelectHTMLAttributes<HTMLSelectElement>;

const Select = ({
  label,
  error,
  options,
  placeholder,
  fullWidth = false,
  className,
  id,
  ...rest
}: SelectProps) => (
  <div className={clsx(styles.wrapper, fullWidth && styles.fullWidth)}>
    {label && (
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
    )}
    <select id={id} className={clsx(styles.root, error && styles.error, className)} {...rest}>
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
    {error && <span className={styles.errorText}>{error}</span>}
  </div>
);

export default Select;
