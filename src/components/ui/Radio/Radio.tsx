import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Radio.module.scss';

type RadioProps = { label?: string } & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

const Radio = ({ label, className, ...rest }: RadioProps) => (
  <label className={clsx(styles.root, className)}>
    <input type="radio" className={styles.input} {...rest} />
    <span className={styles.circle} aria-hidden />
    {label && <span>{label}</span>}
  </label>
);

export default Radio;
