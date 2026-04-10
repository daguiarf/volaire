import { motion } from 'framer-motion';
import type { MarketAssetRow } from '@/src/types/market';
import { formatCurrency, formatPercentage } from '@/src/shared/utils/formatters';

interface TopMoversCardProps {
  title: string;
  items: MarketAssetRow[];
  variant: 'gainers' | 'losers';
}

export function TopMoversCard({ title, items, variant }: TopMoversCardProps) {
  const isGainers = variant === 'gainers';

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080f1e] p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-200">{title}</h3>
        <span
          className={[
            'rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide',
            isGainers
              ? 'bg-emerald-500/10 text-emerald-400'
              : 'bg-rose-500/10 text-rose-400',
          ].join(' ')}
        >
          {items.length} ativos
        </span>
      </div>

      <p className="mb-3 text-[11px] text-slate-600">
        {isGainers
          ? 'Quais moedas mais valorizaram nas últimas 24 horas'
          : 'Quais moedas mais perderam valor nas últimas 24 horas'}
      </p>

      <ul className="space-y-2">
        {items.map((item, i) => (
          <motion.li
            key={item.pair}
            initial={{ opacity: 0, x: isGainers ? -8 : 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}
            className="flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={[
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                  isGainers ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400',
                ].join(' ')}
              >
                {i + 1}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-200">{item.symbol}</p>
                <p className="text-[11px] tabular-nums text-slate-600">{formatCurrency(item.price)}</p>
              </div>
            </div>
            <span
              className={[
                'shrink-0 rounded-full px-2.5 py-1 text-xs font-bold tabular-nums',
                isGainers
                  ? 'bg-emerald-500/10 text-emerald-300'
                  : 'bg-rose-500/10 text-rose-300',
              ].join(' ')}
            >
              {formatPercentage(item.change24hPct)}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
