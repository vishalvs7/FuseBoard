import { clsx } from 'clsx';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg' | 'none';
  hover?: boolean;
}

export default function Card({ children, className, padding = 'md', hover = false }: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    none: 'p-0',
  };

  return (
    <div
      className={clsx(
        'glass-effect rounded-xl border border-primary-light',
        paddingClasses[padding],
        hover && 'hover:border-accent/30 transition-colors',
        className
      )}
    >
      {children}
    </div>
  );
}