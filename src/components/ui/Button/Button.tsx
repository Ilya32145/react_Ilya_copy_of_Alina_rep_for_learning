import clsx from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.scss';

type ButtonProps = {
  variant?: 'primary' | 'outline' | 'text';
  size?: 'giant' | 'large' | 'medium' | 'small' | 'tiny';
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  iconOnly?: boolean; // квадратная кнопка только с иконкой, иконку передай в children
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  iconLeft,
  iconRight,
  iconOnly = false,
  type = 'button',
  className,
  ...rest
}: ButtonProps) => {
  const classes = clsx(
    styles.root,
    styles[variant],
    styles[size],
    iconOnly && styles.iconOnly,
    className,
  );

  return (
    <button type={type} className={classes} {...rest}>
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
};

export default Button;
