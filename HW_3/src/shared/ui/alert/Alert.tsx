import type { PropsWithChildren } from 'react';
import './alert.css';

type AlertType = 'error' | 'info' | 'success';

interface AlertProps extends PropsWithChildren {
  type?: AlertType;
}

export const Alert = ({ type = 'info', children }: AlertProps): JSX.Element => (
  <div className={`ui-alert ui-alert--${type}`} role="status">
    {children}
  </div>
);
