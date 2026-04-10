'use client';

import { useState, useMemo } from 'react';
import { useKrakenDashboardQuery } from '@/src/services/kraken/kraken.query';
import type { MarketAssetRow } from '@/src/types/market';

export type SortField = 'volume24h' | 'change24hPct' | 'volatility24hPct' | 'price';
export type SortDir = 'asc' | 'desc';

export interface ExplorerFilters {
  query: string;
  sortField: SortField;
  sortDir: SortDir;
  onlyGainers: boolean;
  onlyLosers: boolean;
}

export function useExplorer() {
  const [filters, setFilters] = useState<ExplorerFilters>({
    query: '',
    sortField: 'volume24h',
    sortDir: 'desc',
    onlyGainers: false,
    onlyLosers: false,
  });

  const [quickViewPair, setQuickViewPair] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useKrakenDashboardQuery();

  const filteredRows = useMemo<MarketAssetRow[]>(() => {
    if (!data) return [];

    let rows = [...data.rows];

    if (filters.query) {
      const q = filters.query.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.pair.toLowerCase().includes(q) ||
          r.symbol.toLowerCase().includes(q) ||
          r.base.toLowerCase().includes(q) ||
          r.quote.toLowerCase().includes(q)
      );
    }

    if (filters.onlyGainers) rows = rows.filter((r) => r.change24hPct > 0);
    if (filters.onlyLosers) rows = rows.filter((r) => r.change24hPct < 0);

    rows.sort((a, b) => {
      const mul = filters.sortDir === 'asc' ? 1 : -1;
      return (a[filters.sortField] - b[filters.sortField]) * mul;
    });

    return rows;
  }, [data, filters]);

  const updateFilter = <K extends keyof ExplorerFilters>(key: K, value: ExplorerFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return {
    filters,
    updateFilter,
    filteredRows,
    isLoading,
    isError,
    refetch,
    quickViewPair,
    setQuickViewPair,
    totalCount: data?.rows.length ?? 0,
  };
}
