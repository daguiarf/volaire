'use client';

import { Star, Trash2, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { toggleWatchlistItem, clearWatchlist } from '@/src/features/watchlist/store/watchlist-slice';
import { useKrakenDashboardQuery } from '@/src/services/kraken/kraken.query';
import { formatCurrency, formatPercentage, formatVolume } from '@/src/shared/utils/formatters';
import { TrendChip } from '@/src/shared/trend-chip';
import { VolatilityBadge } from '@/src/shared/volatility-badge';
import { ApiErrorState } from '@/src/shared/api-error-state';

export function WatchlistView() {
  const dispatch = useAppDispatch();
  const watchlistPairs = useAppSelector((s) => s.watchlist.pairs);
  const { data, isLoading, isError, refetch } = useKrakenDashboardQuery();

  const rows = data?.rows ?? [];
  const watchedAssets = watchlistPairs
    .map((pair) => rows.find((r) => r.pair === pair))
    .filter(Boolean);

  if (isError) {
    return (
      <ApiErrorState
        title="Não conseguimos carregar os dados"
        description="Os dados de mercado estão temporariamente indisponíveis."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-400">
            {watchlistPairs.length} {watchlistPairs.length === 1 ? 'ativo' : 'ativos'}
          </span>
        </div>
        {watchlistPairs.length > 0 && (
          <button
            onClick={() => dispatch(clearWatchlist())}
            className="flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/5 px-3 py-1.5 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Limpar tudo
          </button>
        )}
      </div>

      {watchlistPairs.length === 0 && (
        <div className="flex h-52 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#080f1e] text-center">
          <Star className="mb-3 h-10 w-10 text-slate-700" />
          <p className="text-base font-semibold text-slate-400">Sua lista está vazia</p>
          <p className="mt-1 max-w-xs text-sm text-slate-600">
            Vá até o Explorer e clique na estrela ★ ao lado de qualquer ativo para adicioná-lo aqui.
          </p>
          <Link
            href="/explorer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-300 transition-colors hover:bg-indigo-500/20"
          >
            Ir para o Explorer
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {isLoading && watchlistPairs.length > 0 && (
        <div className="space-y-2">
          {watchlistPairs.map((pair) => (
            <div key={pair} className="h-16 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
          ))}
        </div>
      )}

      <AnimatePresence>
        {watchedAssets.map((asset) => {
          if (!asset) return null;
          return (
            <motion.div
              key={asset.pair}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-[#080f1e] p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <p className="text-base font-bold text-slate-100">{asset.symbol}</p>
                  <p className="text-xs text-slate-600">{asset.pair}</p>
                </div>
                <p className="font-mono text-sm text-slate-400">{formatCurrency(asset.price)}</p>
              </div>

              <div className="hidden sm:block text-right">
                <p className="text-[11px] text-slate-600">Volume 24h</p>
                <p className="font-mono text-xs font-medium text-slate-300">${formatVolume(asset.volume24h)}</p>
              </div>

              <div className="hidden md:block">
                <VolatilityBadge value={asset.volatility24hPct} />
              </div>

              <TrendChip value={asset.change24hPct} />

              <button
                onClick={() => dispatch(toggleWatchlistItem(asset.pair))}
                className="shrink-0 text-amber-400 transition-colors hover:text-rose-400"
                title="Remover da lista"
              >
                <Star className="h-5 w-5 fill-amber-400" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
