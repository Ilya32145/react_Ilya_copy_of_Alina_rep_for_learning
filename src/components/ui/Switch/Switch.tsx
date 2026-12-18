import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Switch.module.scss';

type SwitchProps = { label?: string } & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

const Switch = ({ label, className, ...rest }: SwitchProps) => (
  <label className={clsx(styles.root, className)}>
    <input type="checkbox" role="switch" className={styles.input} {...rest} />
    <span className={styles.track} aria-hidden>
      <span className={styles.thumb} />
    </span>
    {label && <span>{label}</span>}
  </label>
);

export default Switch;
