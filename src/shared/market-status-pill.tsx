'use client';

import { cn } from '@/lib/utils';

const statusConfig: Record<string, { label: string; dot: string; text: string }> = {
  online: {
    label: 'Dados ao vivo',
    dot: 'bg-emerald-500',
    text: 'text-emerald-300',
  },
  maintenance: {
    label: 'Manutenção',
    dot: 'bg-amber-500',
    text: 'text-amber-300',
  },
  cancel_only: {
    label: 'Parcial',
    dot: 'bg-orange-500',
    text: 'text-orange-300',
  },
  post_only: {
    label: 'Limitado',
    dot: 'bg-sky-500',
    text: 'text-sky-300',
  },
  limit_only: {
    label: 'Limitado',
    dot: 'bg-violet-500',
    text: 'text-violet-300',
  },
  unknown: {
    label: 'Verificando…',
    dot: 'bg-zinc-500',
    text: 'text-zinc-400',
  },
};

export function MarketStatusPill({ status }: { status: string }) {
  const normalized = status?.toLowerCase?.() ?? 'unknown';
  const config = statusConfig[normalized] ?? statusConfig.unknown;
  const isOnline = normalized === 'online';

  return (
    <div className="flex items-center gap-1.5">
      <span className="relative flex h-2 w-2">
        {isOnline && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        )}
        <span className={cn('relative inline-flex h-2 w-2 rounded-full', config.dot)} />
      </span>
      <span className={cn('text-xs font-medium', config.text)}>{config.label}</span>
    </div>
  );
}
