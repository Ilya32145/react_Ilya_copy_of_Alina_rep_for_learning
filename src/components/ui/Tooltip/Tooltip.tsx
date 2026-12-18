import type { ReactNode } from 'react';
import clsx from 'clsx';
import styles from './Tooltip.module.scss';

type TooltipProps = {
  content: ReactNode;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
};

const Tooltip = ({ content, children, position = 'top', className }: TooltipProps) => (
  <span className={clsx(styles.root, styles[position], className)}>
    {children}
    <span role="tooltip" className={styles.content}>
      {content}
    </span>
  </span>
);

export default Tooltip;
