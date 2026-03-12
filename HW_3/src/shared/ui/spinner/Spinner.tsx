import './spinner.css';

interface SpinnerProps {
  size?: 'sm' | 'md';
}

export const Spinner = ({ size = 'md' }: SpinnerProps): JSX.Element => (
  <span className={`ui-spinner ui-spinner--${size}`} aria-label="loading" />
);
