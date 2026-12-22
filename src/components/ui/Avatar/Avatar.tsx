import type { ImgHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Avatar.module.scss';

type AvatarProps = { name?: string; size?: 'sm' | 'md' | 'lg'; src?: string } & Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'alt'
>;

const Avatar = ({ name = '', size = 'md', src, className, ...rest }: AvatarProps) => {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  return src ? (
    <img src={src} alt={name} className={clsx(styles.root, styles[size], className)} {...rest} />
  ) : (
    <span
      className={clsx(styles.root, styles[size], styles.fallback, className)}
      role="img"
      aria-label={name || 'Avatar'}
    >
      {initials || '?'}
    </span>
  );
};

export default Avatar;
