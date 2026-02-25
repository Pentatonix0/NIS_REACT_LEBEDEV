import type { PropsWithChildren } from 'react';
import './empty-state.css';

interface EmptyStateProps extends PropsWithChildren {
  title: string;
}

export const EmptyState = ({ title, children }: EmptyStateProps): JSX.Element => (
  <div className="ui-empty-state">
    <h3 className="ui-empty-state__title">{title}</h3>
    {children ? <p className="ui-empty-state__description">{children}</p> : null}
  </div>
);
