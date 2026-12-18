import clsx from 'clsx';
import styles from './Spinner.module.scss';

type SpinnerProps = { size?: 'sm' | 'md' | 'lg'; className?: string; label?: string };

const Spinner = ({ size = 'md', className, label = 'Загрузка' }: SpinnerProps) => (
  <span className={clsx(styles.root, styles[size], className)} role="status" aria-label={label} />
);

export default Spinner;
