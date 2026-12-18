import type { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';
import styles from './Badge.module.scss';

type BadgeProps = {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
  size?: 'sm' | 'md';
} & HTMLAttributes<HTMLSpanElement>;

const Badge = ({ children, variant = 'neutral', size = 'md', className, ...rest }: BadgeProps) => (
  <span className={clsx(styles.root, styles[variant], styles[size], className)} {...rest}>
    {children}
  </span>
);

export default Badge;
