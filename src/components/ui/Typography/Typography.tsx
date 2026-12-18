import clsx from 'clsx';
import type { ElementType, HTMLAttributes } from 'react';
import styles from './Typography.module.scss';

type Variant =
  'h1' | 'h2' | 'h3' | 'h4' | 'subtitle1' | 'subtitle2' | 'caption1' | 'caption2' | 'label';

export type TypographyProps = {
  variant?: Variant;
  text: string;
  as?: ElementType;
} & Omit<HTMLAttributes<HTMLElement>, 'children'>;

const tags: Record<Variant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  subtitle1: 'p',
  subtitle2: 'p',
  caption1: 'span',
  caption2: 'span',
  label: 'span',
};

const Typography = ({ variant = 'subtitle1', text, as, className, ...rest }: TypographyProps) => {
  const Tag = as ?? tags[variant];

  return (
    <Tag className={clsx(styles.root, styles[variant], className)} {...rest}>
      {text}
    </Tag>
  );
};

export default Typography;
