import { ReactNode } from 'react';
import { clsx } from 'clsx';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number; // percentage change, positive or negative
  icon?: ReactNode;
  description?: string;
  loading?: boolean;
}

export default function StatsCard({ title, value, change, icon, description, loading }: StatsCardProps) {
  const isPositive = change && change > 0;
  
  return (
    <div className="glass-effect p-6 rounded-xl border border-primary-light">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-400">{title}</h3>
        {icon && <div className="text-accent">{icon}</div>}
      </div>
      
      {loading ? (
        <div className="h-8 bg-primary-light/50 rounded animate-pulse"></div>
      ) : (
        <div className="flex items-baseline mb-2">
          <div className="text-2xl font-bold">{value}</div>
          {change !== undefined && (
            <div className={clsx(
              'flex items-center ml-3 text-sm font-medium',
              isPositive ? 'text-green-400' : 'text-red-400'
            )}>
              {isPositive ? (
                <TrendingUp className="h-4 w-4 mr-1" />
              ) : (
                <TrendingDown className="h-4 w-4 mr-1" />
              )}
              {Math.abs(change)}%
            </div>
          )}
        </div>
      )}
      
      {description && (
        <p className="text-sm text-gray-500">{description}</p>
      )}
    </div>
  );
}