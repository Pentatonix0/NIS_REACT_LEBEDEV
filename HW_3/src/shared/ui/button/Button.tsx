import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import './button.css';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

type Size = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, PropsWithChildren {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}: ButtonProps): JSX.Element => {
  const classNames = ['ui-button', `ui-button--${variant}`, `ui-button--${size}`];
  if (fullWidth) {
    classNames.push('ui-button--full');
  }
  if (className) {
    classNames.push(className);
  }

  return (
    <button className={classNames.join(' ')} {...rest}>
      {children}
    </button>
  );
};
