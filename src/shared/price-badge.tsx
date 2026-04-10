import { cn } from '@/lib/utils';
import { formatCurrency } from './utils/formatters';

interface PriceBadgeProps {
  value: number;
  className?: string;
}

export function PriceBadge({ value, className }: PriceBadgeProps) {
  return (
    <span
      className={cn(
        'font-mono text-sm font-medium tabular-nums text-slate-100',
        className
      )}
    >
      {formatCurrency(value)}
    </span>
  );
}
