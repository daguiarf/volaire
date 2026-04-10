import { Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import type { MarketAssetRow } from '@/src/types/market';
import { formatCurrency, formatPercentage } from '@/src/shared/utils/formatters';
import { VolatilityBadge } from '@/src/shared/volatility-badge';

interface MostVolatileCardProps {
  items: MarketAssetRow[];
}

export function MostVolatileCard({ items }: MostVolatileCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#080f1e] p-5">
      <div className="mb-1 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10">
          <Zap className="h-3.5 w-3.5 text-amber-400" />
        </div>
        <h3 className="text-sm font-bold text-slate-200">Ativos em movimento</h3>
        <span className="ml-auto rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-400">
          alta oscilação
        </span>
      </div>

      <p className="mb-4 text-[11px] text-slate-600">
        Estas moedas tiveram as maiores oscilações de preço hoje — atenção redobrada ao operar com elas
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.div
            key={item.pair}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            className="rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.04]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-200">{item.symbol}</p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                  {formatCurrency(item.price)}
                </p>
              </div>
              <span
                className={[
                  'shrink-0 text-xs font-bold tabular-nums',
                  item.change24hPct >= 0 ? 'text-emerald-400' : 'text-rose-400',
                ].join(' ')}
              >
                {formatPercentage(item.change24hPct)}
              </span>
            </div>
            <div className="mt-2">
              <VolatilityBadge value={item.volatility24hPct} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
