import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.scss';

type Variant = 'vertical' | 'horizontal';

export type CardProps = {
  title: string;
  image?: string;
  variant?: Variant;
  children?: ReactNode;
  actions?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, 'title'>;

const Card = ({
  title,
  image,
  variant = 'vertical',
  children,
  actions,
  className,
  ...rest
}: CardProps) => (
  <div className={clsx(styles.root, styles[variant], className)} {...rest}>
    {image && (
      <div className={styles.media}>
        <img className={styles.image} src={image} alt={title} />
      </div>
    )}

    <div className={styles.body}>
      <h3 className={styles.title}>{title}</h3>
      {children && <div className={styles.content}>{children}</div>}
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  </div>
);

export default Card;
