export interface MarketAssetRow {
  pair: string;
  symbol: string;
  base: string;
  quote: string;
  price: number;
  open24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  trades24h: number;
  change24hPct: number;
  volatility24hPct: number;
  spreadPct: number;
  trend: 'up' | 'down' | 'flat';
}

export interface MarketOverview {
  totalPairs: number;
  gainers: number;
  losers: number;
  avgVolatilityPct: number;
  topGainer?: MarketAssetRow;
  topLoser?: MarketAssetRow;
  mostVolatile?: MarketAssetRow;
}

export interface OhlcPoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  vwap: number;
  volume: number;
  count: number;
}

export interface KrakenStatus {
  status: string;
  timestamp?: string;
}