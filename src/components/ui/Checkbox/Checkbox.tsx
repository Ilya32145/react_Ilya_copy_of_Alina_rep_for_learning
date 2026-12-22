import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Checkbox.module.scss';

type CheckboxProps = { label?: string } & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

const Checkbox = ({ label, className, ...rest }: CheckboxProps) => (
  <label className={clsx(styles.root, className)}>
    <input type="checkbox" className={styles.input} {...rest} />
    <span className={styles.box} aria-hidden />
    {label && <span>{label}</span>}
  </label>
);

export default Checkbox;
