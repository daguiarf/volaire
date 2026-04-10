import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KpiCardProps {
  title: string;
  value: string;
  description?: string;
  icon?: LucideIcon;
  tone?: 'default' | 'success' | 'danger' | 'warning';
}

const toneMap = {
  default: 'text-slate-400',
  success: 'text-emerald-400',
  danger: 'text-rose-400',
  warning: 'text-amber-400',
};

const iconBgMap = {
  default: 'bg-slate-500/10 text-slate-400',
  success: 'bg-emerald-500/10 text-emerald-400',
  danger: 'bg-rose-500/10 text-rose-400',
  warning: 'bg-amber-500/10 text-amber-400',
};

export function KpiCard({ title, value, description, icon: Icon, tone = 'default' }: KpiCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{title}</p>
          <p className={cn('mt-2 text-2xl font-semibold tracking-tight', toneMap[tone])}>
            {value}
          </p>
          {description && (
            <p className="mt-1 truncate text-xs text-slate-500">{description}</p>
          )}
        </div>
        {Icon && (
          <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', iconBgMap[tone])}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
    </div>
  );
}
