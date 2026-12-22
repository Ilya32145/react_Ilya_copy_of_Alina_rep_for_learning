import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Slider.module.scss';

type SliderProps = { label?: string; showValue?: boolean } & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type'
>;

const Slider = ({
  label,
  showValue = false,
  value,
  defaultValue,
  className,
  ...rest
}: SliderProps) => {
  const currentValue = value ?? defaultValue;
  return (
    <div className={styles.wrapper}>
      {(label || showValue) && (
        <div className={styles.heading}>
          {label && <label>{label}</label>}
          {showValue && <span>{currentValue}</span>}
        </div>
      )}
      <input
        type="range"
        className={clsx(styles.root, className)}
        value={value}
        defaultValue={defaultValue}
        {...rest}
      />
    </div>
  );
};

export default Slider;
