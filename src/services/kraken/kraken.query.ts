import { useQuery } from '@tanstack/react-query';
import { krakenService } from './kraken.service';
import {
  buildMarketOverview,
  mapKrakenAssets,
  mapOhlc,
  mapOrderBook,
  mapSystemStatus,
  mapTickerToMarketRows,
  mapTrades,
} from './kraken.mapper';

export const krakenQueryKeys = {
  status: ['kraken', 'status'] as const,
  assets: ['kraken', 'assets'] as const,
  assetPairs: ['kraken', 'asset-pairs'] as const,
  ticker: (pair?: string) => ['kraken', 'ticker', pair ?? 'all'] as const,
  ohlc: (pair: string, interval: number) => ['kraken', 'ohlc', pair, interval] as const,
  trades: (pair: string) => ['kraken', 'trades', pair] as const,
  orderBook: (pair: string) => ['kraken', 'order-book', pair] as const,
  dashboard: ['kraken', 'dashboard'] as const,
};

export const useKrakenStatusQuery = () =>
  useQuery({
    queryKey: krakenQueryKeys.status,
    queryFn: async () => {
      const result = await krakenService.getSystemStatus();
      return mapSystemStatus(result.status, result.timestamp);
    },
    staleTime: 30_000,
    refetchInterval: 60_000,
  });

export const useKrakenAssetsQuery = () =>
  useQuery({
    queryKey: krakenQueryKeys.assets,
    queryFn: async () => {
      const result = await krakenService.getAssets();
      return mapKrakenAssets(result);
    },
    staleTime: 5 * 60_000,
  });

export const useKrakenOhlcQuery = (pair: string, interval = 60) =>
  useQuery({
    queryKey: krakenQueryKeys.ohlc(pair, interval),
    queryFn: async () => {
      const result = await krakenService.getOhlc(pair, interval);
      const candles = result[pair];
      if (!Array.isArray(candles)) return [];
      return mapOhlc(candles);
    },
    enabled: Boolean(pair),
    staleTime: 60_000,
    refetchInterval: 120_000,
  });

export const useKrakenTradesQuery = (pair: string) =>
  useQuery({
    queryKey: krakenQueryKeys.trades(pair),
    queryFn: async () => {
      const result = await krakenService.getRecentTrades(pair, 50);
      const entries = result[pair];
      if (!Array.isArray(entries)) return [];
      return mapTrades(entries);
    },
    enabled: Boolean(pair),
    staleTime: 15_000,
    refetchInterval: 30_000,
  });

export const useKrakenOrderBookQuery = (pair: string) =>
  useQuery({
    queryKey: krakenQueryKeys.orderBook(pair),
    queryFn: async () => {
      const result = await krakenService.getOrderBook(pair, 25);
      return mapOrderBook(pair, result);
    },
    enabled: Boolean(pair),
    staleTime: 10_000,
    refetchInterval: 20_000,
  });

export const useKrakenTickerQuery = (pair?: string) =>
  useQuery({
    queryKey: krakenQueryKeys.ticker(pair),
    queryFn: async () => {
      return krakenService.getTicker(pair);
    },
    staleTime: 15_000,
    refetchInterval: 30_000,
  });

export const useKrakenDashboardQuery = () =>
  useQuery({
    queryKey: krakenQueryKeys.dashboard,
    queryFn: async () => {
      const [pairs, ticker, status] = await Promise.all([
        krakenService.getAssetPairs(),
        krakenService.getTicker(),
        krakenService.getSystemStatus(),
      ]);

      const rows = mapTickerToMarketRows(pairs, ticker);
      const overview = buildMarketOverview(rows);

      return {
        rows,
        overview,
        status: mapSystemStatus(status.status, status.timestamp),
      };
    },
    staleTime: 45_000,
    refetchInterval: 60_000,
  });
