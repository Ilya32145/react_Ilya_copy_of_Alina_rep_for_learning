import clsx from 'clsx';
import type { HTMLAttributes } from 'react';
import { icons, type IconName } from './icons';
import styles from './Icon.module.scss';

type Size = 'sm' | 'md' | 'lg';

type IconProps = {
  name: IconName;
  size?: Size;
  spin?: boolean;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'dangerouslySetInnerHTML'>;

const Icon = ({
  name,
  size = 'md',
  spin = false,
  className,
  'aria-label': ariaLabel,
  ...rest
}: IconProps) => {
  const classes = clsx(styles.root, styles[size], spin && styles.spin, className);

  return (
    <span
      className={classes}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      dangerouslySetInnerHTML={{ __html: icons[name] }}
      {...rest}
    />
  );
};

export default Icon;
