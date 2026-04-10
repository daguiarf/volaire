'use client';

import { useRef } from 'react';
import { Search, SlidersHorizontal, X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExplorer, type SortField } from '../hooks/use-explorer';
import { ApiErrorState } from '@/src/shared/api-error-state';
import { NoResultsState } from '@/src/shared/no-results-state';
import { TrendChip } from '@/src/shared/trend-chip';
import { VolatilityBadge } from '@/src/shared/volatility-badge';
import { formatCurrency, formatVolume } from '@/src/shared/utils/formatters';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { toggleWatchlistItem } from '@/src/features/watchlist/store/watchlist-slice';
import { cn } from '@/lib/utils';

const SORT_OPTIONS: { label: string; hint: string; value: SortField }[] = [
  { label: 'Volume', hint: 'Mais negociados', value: 'volume24h' },
  { label: 'Variação', hint: 'Maior alta/queda', value: 'change24hPct' },
  { label: 'Oscilação', hint: 'Mais instáveis', value: 'volatility24hPct' },
  { label: 'Preço', hint: 'Mais caros', value: 'price' },
];

export function ExplorerView() {
  const dispatch = useAppDispatch();
  const watchlistPairs = useAppSelector((s) => s.watchlist.pairs);
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    filters,
    updateFilter,
    filteredRows,
    isLoading,
    isError,
    refetch,
    totalCount,
  } = useExplorer();

  if (isError) {
    return (
      <ApiErrorState
        title="Não foi possível carregar os ativos"
        description="Os dados de mercado estão temporariamente indisponíveis."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
          <input
            ref={inputRef}
            value={filters.query}
            onChange={(e) => updateFilter('query', e.target.value)}
            placeholder="Buscar por nome ou símbolo…"
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pl-9 pr-8 text-sm text-slate-200 placeholder:text-slate-600 outline-none transition-colors focus:border-white/20"
          />
          {filters.query && (
            <button
              onClick={() => updateFilter('query', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5 text-slate-600" />
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                if (filters.sortField === opt.value) {
                  updateFilter('sortDir', filters.sortDir === 'desc' ? 'asc' : 'desc');
                } else {
                  updateFilter('sortField', opt.value);
                  updateFilter('sortDir', 'desc');
                }
              }}
              title={opt.hint}
              className={cn(
                'rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                filters.sortField === opt.value
                  ? 'bg-white/10 text-slate-100'
                  : 'text-slate-500 hover:text-slate-300'
              )}
            >
              {opt.label}
              {filters.sortField === opt.value && (
                <span className="ml-1 text-[10px]">{filters.sortDir === 'desc' ? '↓' : '↑'}</span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              updateFilter('onlyGainers', !filters.onlyGainers);
              if (!filters.onlyGainers) updateFilter('onlyLosers', false);
            }}
            className={cn(
              'rounded-xl border px-3 py-2 text-xs font-medium transition-colors',
              filters.onlyGainers
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-white/10 bg-white/[0.03] text-slate-500 hover:text-slate-300'
            )}
          >
            Somente altas
          </button>
          <button
            onClick={() => {
              updateFilter('onlyLosers', !filters.onlyLosers);
              if (!filters.onlyLosers) updateFilter('onlyGainers', false);
            }}
            className={cn(
              'rounded-xl border px-3 py-2 text-xs font-medium transition-colors',
              filters.onlyLosers
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                : 'border-white/10 bg-white/[0.03] text-slate-500 hover:text-slate-300'
            )}
          >
            Somente quedas
          </button>
        </div>

        <p className="ml-auto text-xs text-slate-600">
          {filteredRows.length} de {totalCount} ativos
        </p>
      </div>

      {/* Tabela */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080f1e]">
        {isLoading ? (
          <div className="space-y-2 p-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded-xl bg-white/[0.03]" />
            ))}
          </div>
        ) : filteredRows.length === 0 ? (
          <NoResultsState query={filters.query} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {[
                    '#',
                    'Ativo',
                    'Preço',
                    'Variação 24h',
                    'Volume',
                    'Oscilação',
                    'Spread',
                    '',
                  ].map((col) => (
                    <th
                      key={col}
                      className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-[0.15em] text-slate-600"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <AnimatePresence>
                <tbody>
                  {filteredRows.map((asset, i) => {
                    const inWatchlist = watchlistPairs.includes(asset.pair);
                    return (
                      <motion.tr
                        key={asset.pair}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: Math.min(i * 0.015, 0.25) }}
                        className="group border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="px-4 py-3 text-xs text-slate-600">{i + 1}</td>
                        <td className="px-4 py-3">
                          <div>
                            <p className="font-bold text-slate-200">{asset.symbol}</p>
                            <p className="text-[11px] text-slate-600">
                              {asset.base} / {asset.quote}
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-300">
                          {formatCurrency(asset.price)}
                        </td>
                        <td className="px-4 py-3">
                          <TrendChip value={asset.change24hPct} />
                        </td>
                        <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-400">
                          ${formatVolume(asset.volume24h)}
                        </td>
                        <td className="px-4 py-3">
                          <VolatilityBadge value={asset.volatility24hPct} />
                        </td>
                        <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-500">
                          {asset.spreadPct.toFixed(3)}%
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => dispatch(toggleWatchlistItem(asset.pair))}
                            title={inWatchlist ? 'Remover da lista' : 'Adicionar à lista'}
                            className="transition-colors"
                          >
                            <Star
                              className={cn(
                                'h-4 w-4 transition-colors',
                                inWatchlist
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-700 hover:text-amber-400'
                              )}
                            />
                          </button>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </AnimatePresence>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
