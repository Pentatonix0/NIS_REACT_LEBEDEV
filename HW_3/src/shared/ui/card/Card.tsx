import type { PropsWithChildren } from 'react';
import './card.css';

interface CardProps extends PropsWithChildren {
  className?: string;
}

export const Card = ({ className = '', children }: CardProps): JSX.Element => (
  <section className={`ui-card ${className}`.trim()}>{children}</section>
);
