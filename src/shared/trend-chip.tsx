import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatPercentage } from './utils/formatters';

interface TrendChipProps {
  value: number;
  showIcon?: boolean;
  className?: string;
}

export function TrendChip({ value, showIcon = true, className }: TrendChipProps) {
  const isUp = value > 0;
  const isFlat = Math.abs(value) < 0.05;

  if (isFlat) {
    return (
      <span
        title="Sem variação significativa"
        className={cn(
          'inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-1 text-xs font-semibold text-slate-400',
          className
        )}
      >
        {showIcon && <Minus className="h-3 w-3" />}
        {formatPercentage(value)}
      </span>
    );
  }

  return (
    <span
      title={isUp ? 'Em valorização' : 'Em queda'}
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        isUp ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300',
        className
      )}
    >
      {showIcon && (isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />)}
      {formatPercentage(value)}
    </span>
  );
}
