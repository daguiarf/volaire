import { cn } from '@/lib/utils';

interface VolatilityBadgeProps {
  value: number;
  className?: string;
}

function getVolatilityTier(pct: number) {
  if (pct >= 10) return { label: 'Extrema', className: 'bg-rose-500/15 text-rose-300 border-rose-500/20' };
  if (pct >= 5) return { label: 'Alta', className: 'bg-orange-500/15 text-orange-300 border-orange-500/20' };
  if (pct >= 2) return { label: 'Média', className: 'bg-amber-500/15 text-amber-300 border-amber-500/20' };
  return { label: 'Baixa', className: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20' };
}

export function VolatilityBadge({ value, className }: VolatilityBadgeProps) {
  const tier = getVolatilityTier(value);

  return (
    <span
      title={`Oscilação de ${value.toFixed(1)}% hoje`}
      className={cn(
        'inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium',
        tier.className,
        className
      )}
    >
      {tier.label} · {value.toFixed(1)}%
    </span>
  );
}
