'use client';

import { useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { setSelectedPair } from '@/src/features/ui/store/ui-slice';
import {
  useKrakenDashboardQuery,
  useKrakenOhlcQuery,
} from '@/src/services/kraken/kraken.query';

const OHLC_INTERVAL_1D = 60;

export function useDashboardMarketData() {
  const dispatch = useAppDispatch();
  const selectedPair = useAppSelector((state) => state.ui.selectedPair);

  const dashboardQuery = useKrakenDashboardQuery();
  const ohlcQuery = useKrakenOhlcQuery(selectedPair, OHLC_INTERVAL_1D);

  const data = useMemo(() => {
    if (!dashboardQuery.data) return null;

    const { rows, overview, status } = dashboardQuery.data;

    const avgChange =
      rows.length > 0
        ? rows.reduce((acc, r) => acc + r.change24hPct, 0) / rows.length
        : 0;

    const chartPairs = rows.slice(0, 12).map((r) => r.pair);

    const selectedAsset =
      rows.find((r) => r.pair === selectedPair) ?? rows[0];

    const topGainers = [...rows]
      .filter((r) => r.change24hPct > 0)
      .sort((a, b) => b.change24hPct - a.change24hPct)
      .slice(0, 6);

    const topLosers = [...rows]
      .filter((r) => r.change24hPct < 0)
      .sort((a, b) => a.change24hPct - b.change24hPct)
      .slice(0, 6);

    const mostVolatile = [...rows]
      .sort((a, b) => b.volatility24hPct - a.volatility24hPct)
      .slice(0, 6);

    const ranking = rows.slice(0, 30);

    return {
      marketOverview: {
        trackedAssets: overview.totalPairs,
        average24hChange: avgChange,
        topGainer: {
          change24h: overview.topGainer?.change24hPct ?? 0,
          symbol: overview.topGainer?.symbol ?? '—',
        },
        topLoser: {
          change24h: overview.topLoser?.change24hPct ?? 0,
          symbol: overview.topLoser?.symbol ?? '—',
        },
      },
      chartPairs,
      selectedAssetHistory: ohlcQuery.data ?? [],
      selectedAssetSummary: {
        price: selectedAsset?.price ?? 0,
        change24h: selectedAsset?.change24hPct ?? 0,
        volume24h: selectedAsset?.volume24h ?? 0,
        high24h: selectedAsset?.high24h ?? 0,
        low24h: selectedAsset?.low24h ?? 0,
        symbol: selectedAsset?.symbol ?? selectedPair,
      },
      topGainers,
      topLosers,
      mostVolatile,
      systemStatus: {
        status: status.status,
        message: status.timestamp
          ? `Last updated: ${new Date(status.timestamp).toLocaleTimeString()}`
          : 'Operational',
      },
      ranking,
    };
  }, [dashboardQuery.data, ohlcQuery.data, selectedPair]);

  return {
    data,
    isLoading: dashboardQuery.isLoading,
    isError: dashboardQuery.isError,
    error: dashboardQuery.error,
    refetch: dashboardQuery.refetch,
    selectedPair,
    setSelectedPair: (pair: string) => dispatch(setSelectedPair(pair)),
  };
}
