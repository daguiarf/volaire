'use client';

import { cn } from '@/lib/utils';

export type TimeRange = '1D' | '7D' | '30D' | '90D';

export const TIME_RANGE_INTERVALS: Record<TimeRange, number> = {
  '1D': 60,
  '7D': 240,
  '30D': 1440,
  '90D': 10080,
};

const ranges: { value: TimeRange; label: string }[] = [
  { value: '1D', label: '1 dia' },
  { value: '7D', label: '7 dias' },
  { value: '30D', label: '30 dias' },
  { value: '90D', label: '90 dias' },
];

interface TimeRangeTabsProps {
  value: TimeRange;
  onChange: (range: TimeRange) => void;
}

export function TimeRangeTabs({ value, onChange }: TimeRangeTabsProps) {
  return (
    <div className="flex items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.03] p-1">
      {ranges.map((range) => (
        <button
          key={range.value}
          onClick={() => onChange(range.value)}
          className={cn(
            'rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
            value === range.value
              ? 'bg-white/10 text-slate-100 shadow-sm'
              : 'text-slate-500 hover:text-slate-300'
          )}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
}
