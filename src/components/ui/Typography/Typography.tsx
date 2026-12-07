import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import styles from './Typography.module.scss';

type Variant =
  'h1' | 'h2' | 'h3' | 'h4' | 'subtitle1' | 'subtitle2' | 'caption1' | 'caption2' | 'label';

export type TypographyProps = {
  variant?: Variant;
  color?: string;
  children: ReactNode;
} & HTMLAttributes<HTMLElement>;

// какой html-тег рендерить для каждого варианта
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

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

const Typography = ({
  variant = 'subtitle1',
  color,
  children,
  className,
  style,
  ...rest
}: TypographyProps) => {
  const Tag = tags[variant];

  return (
    <Tag
      className={cx(styles.root, styles[variant], className)}
      style={{ color, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Typography;
