import { KrakenStatus, MarketAssetRow, MarketOverview, OhlcPoint } from '@/src/types/market';
import {
  KrakenAssetInfoItem,
  KrakenAssetsResponse,
  KrakenAssetPairsResponse,
  KrakenDepthResponse,
  KrakenOhlcCandle,
  KrakenTickerItem,
  KrakenTickerResponse,
  KrakenTradeEntry,
  KrakenTradesResponse,
} from './kraken.types';
import { Asset } from '@/src/types/asset';
import { OrderBook, OrderBookLevel, Trade } from '@/src/types/trade';

const toNumber = (value: string | number | undefined | null) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const mapKrakenAsset = (id: string, item: KrakenAssetInfoItem): Asset => ({
  id,
  altname: item.altname,
  name: item.altname,
  decimals: item.decimals,
  displayDecimals: item.display_decimals,
  status: item.status,
  collateralValue: item.collateral_value ?? null,
});

export const mapKrakenAssets = (payload: KrakenAssetsResponse): Asset[] =>
  Object.entries(payload).map(([id, item]) => mapKrakenAsset(id, item));

export const mapTickerToMarketRows = (
  pairs: KrakenAssetPairsResponse,
  tickers: KrakenTickerResponse
): MarketAssetRow[] => {
  return Object.entries(tickers)
    .map(([pairKey, ticker]) => {
      const pairInfo = pairs[pairKey];

      if (!pairInfo) return null;

      const price = toNumber(ticker.c?.[0]);
      const open24h = toNumber(ticker.o);
      const high24h = toNumber(ticker.h?.[1]);
      const low24h = toNumber(ticker.l?.[1]);
      const volume24h = toNumber(ticker.v?.[1]);
      const trades24h = Number(ticker.t?.[1] ?? 0);
      const ask = toNumber(ticker.a?.[0]);
      const bid = toNumber(ticker.b?.[0]);

      const change24hPct = open24h ? ((price - open24h) / open24h) * 100 : 0;
      const volatility24hPct =
        low24h > 0 ? ((high24h - low24h) / low24h) * 100 : 0;
      const spreadPct = bid > 0 ? ((ask - bid) / bid) * 100 : 0;

      return {
        pair: pairKey,
        symbol: pairInfo.altname,
        base: pairInfo.base,
        quote: pairInfo.quote,
        price,
        open24h,
        high24h,
        low24h,
        volume24h,
        trades24h,
        change24hPct,
        volatility24hPct,
        spreadPct,
        trend:
          change24hPct > 0.15 ? 'up' : change24hPct < -0.15 ? 'down' : 'flat',
      } satisfies MarketAssetRow;
    })
    .filter((item): item is MarketAssetRow => Boolean(item))
    .sort((a, b) => b.volume24h - a.volume24h);
};

export const buildMarketOverview = (rows: MarketAssetRow[]): MarketOverview => {
  const gainers = rows.filter((row) => row.change24hPct > 0).length;
  const losers = rows.filter((row) => row.change24hPct < 0).length;
  const avgVolatilityPct =
    rows.length > 0
      ? rows.reduce((acc, row) => acc + row.volatility24hPct, 0) / rows.length
      : 0;

  const sortedByGainers = [...rows].sort((a, b) => b.change24hPct - a.change24hPct);
  const sortedByLosers = [...rows].sort((a, b) => a.change24hPct - b.change24hPct);
  const sortedByVolatility = [...rows].sort(
    (a, b) => b.volatility24hPct - a.volatility24hPct
  );

  return {
    totalPairs: rows.length,
    gainers,
    losers,
    avgVolatilityPct,
    topGainer: sortedByGainers[0],
    topLoser: sortedByLosers[0],
    mostVolatile: sortedByVolatility[0],
  };
};

export const mapSystemStatus = (status: string, timestamp?: string): KrakenStatus => ({
  status,
  timestamp,
});

export const mapOhlc = (candles: KrakenOhlcCandle[]): OhlcPoint[] =>
  candles.map((item) => ({
    time: item[0],
    open: toNumber(item[1]),
    high: toNumber(item[2]),
    low: toNumber(item[3]),
    close: toNumber(item[4]),
    vwap: toNumber(item[5]),
    volume: toNumber(item[6]),
    count: Number(item[7]),
  }));

export const mapTrades = (entries: KrakenTradeEntry[]): Trade[] =>
  entries.map((entry) => ({
    price: toNumber(entry[0]),
    volume: toNumber(entry[1]),
    time: Number(entry[2]),
    side: entry[3] === 'b' ? 'buy' : 'sell',
    type: entry[4] === 'm' ? 'market' : 'limit',
  }));

export const mapOrderBook = (pair: string, raw: KrakenDepthResponse): OrderBook => {
  const book = raw[pair];
  if (!book) return { asks: [], bids: [] };

  const mapLevel = (level: [string, string, number]): OrderBookLevel => ({
    price: toNumber(level[0]),
    volume: toNumber(level[1]),
    timestamp: Number(level[2]),
  });

  return {
    asks: book.asks.map(mapLevel),
    bids: book.bids.map(mapLevel),
  };
};
