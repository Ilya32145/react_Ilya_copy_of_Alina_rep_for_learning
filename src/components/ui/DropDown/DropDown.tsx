import clsx from 'clsx';
import { useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import Button from '../Button/Button';
import styles from './DropDown.module.scss';

type Variant = 'primary' | 'outline' | 'secondary' | 'text';
type Size = 'sm' | 'md' | 'lg';

type DropdownItem = {
  key: string;
  label: string;
  icon?: ReactNode;
  danger?: boolean;
  disabled?: boolean;
};

type DropdownProps = {
  label?: string;
  items: DropdownItem[];
  onSelect?: (key: string) => void;
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  icon?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect'>;

const Dropdown = ({
  label,
  items,
  onSelect,
  variant = 'outline',
  size = 'md',
  disabled = false,
  icon,
  className,
  ...rest
}: DropdownProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={clsx(styles.root, className)}>
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        icon={icon}
        onClick={() => setOpen(!open)}
        {...rest}
      >
        {label}
      </Button>

      {open && !disabled && (
        <div className={styles.menu}>
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              disabled={item.disabled}
              className={clsx(styles.item, item.danger && styles.danger)}
              onClick={() => {
                onSelect?.(item.key);
                setOpen(false);
              }}
            >
              {item.icon && <span className={styles.icon}>{item.icon}</span>}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
