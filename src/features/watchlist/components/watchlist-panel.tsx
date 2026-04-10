'use client';

import { Star, StarOff, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { toggleWatchlistItem } from '@/src/features/watchlist/store/watchlist-slice';
import { useKrakenDashboardQuery } from '@/src/services/kraken/kraken.query';
import { formatCurrency, formatPercentage } from '@/src/shared/utils/formatters';

interface WatchlistPanelProps {
  compact?: boolean;
}

export function WatchlistPanel({ compact = false }: WatchlistPanelProps) {
  const dispatch = useAppDispatch();
  const watchlistPairs = useAppSelector((state) => state.watchlist.pairs);
  const { data: dashboardData, isLoading } = useKrakenDashboardQuery();

  const rows = dashboardData?.rows ?? [];
  const watchedAssets = watchlistPairs
    .map((pair) => rows.find((r) => r.pair === pair))
    .filter(Boolean);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080f1e] p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <h3 className="text-sm font-bold text-slate-200">Minha lista</h3>
          {watchlistPairs.length > 0 && (
            <span className="rounded-full bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-400">
              {watchlistPairs.length}
            </span>
          )}
        </div>
        {!compact && (
          <Link
            href="/watchlist"
            className="text-xs text-slate-500 transition-colors hover:text-slate-300"
          >
            Gerenciar →
          </Link>
        )}
      </div>

      {isLoading && (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-10 animate-pulse rounded-xl bg-white/[0.03]" />
          ))}
        </div>
      )}

      {!isLoading && watchedAssets.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <StarOff className="h-6 w-6 text-slate-600" />
          <div>
            <p className="text-sm font-medium text-slate-400">Sua lista está vazia</p>
            <p className="mt-0.5 text-xs text-slate-600">
              Adicione ativos para acompanhar de perto
            </p>
          </div>
          <Link
            href="/explorer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-200"
          >
            <Plus className="h-3 w-3" />
            Adicionar ativos
          </Link>
        </div>
      )}

      <AnimatePresence>
        <ul className="space-y-1.5">
          {watchedAssets.map((asset) => {
            if (!asset) return null;
            const isUp = asset.change24hPct >= 0;

            return (
              <motion.li
                key={asset.pair}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-200">{asset.symbol}</p>
                  <p className="font-mono text-[11px] text-slate-500">{formatCurrency(asset.price)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={[
                      'text-xs font-bold tabular-nums',
                      isUp ? 'text-emerald-400' : 'text-rose-400',
                    ].join(' ')}
                  >
                    {formatPercentage(asset.change24hPct)}
                  </span>
                  <button
                    onClick={() => dispatch(toggleWatchlistItem(asset.pair))}
                    className="text-amber-400 transition-colors hover:text-amber-300"
                    aria-label="Remover da lista"
                  >
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                  </button>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </AnimatePresence>

      {compact && watchedAssets.length > 0 && (
        <Link
          href="/watchlist"
          className="mt-3 flex items-center justify-center gap-1 rounded-xl border border-white/5 py-2 text-xs text-slate-600 transition-colors hover:text-slate-400"
        >
          Ver lista completa →
        </Link>
      )}
    </div>
  );
}
