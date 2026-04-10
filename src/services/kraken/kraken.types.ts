export interface KrakenResponse<T> {
  error: string[];
  result: T;
}

export interface KrakenSystemStatusResponse {
  status: string;
  timestamp: string;
}

export interface KrakenAssetInfoItem {
  aclass: string;
  altname: string;
  decimals: number;
  display_decimals: number;
  status?: string;
  collateral_value?: number;
}

export type KrakenAssetsResponse = Record<string, KrakenAssetInfoItem>;

export interface KrakenAssetPairItem {
  altname: string;
  wsname?: string;
  base: string;
  quote: string;
  pair_decimals: number;
  lot_decimals: number;
  status?: string;
  tick_size?: string;
}

export type KrakenAssetPairsResponse = Record<string, KrakenAssetPairItem>;

export interface KrakenTickerItem {
  a: string[];
  b: string[];
  c: string[];
  v: string[];
  p: string[];
  t: number[];
  l: string[];
  h: string[];
  o: string;
}

export type KrakenTickerResponse = Record<string, KrakenTickerItem>;

export type KrakenOhlcCandle = [
  number,
  string,
  string,
  string,
  string,
  string,
  string,
  number
];

export type KrakenOhlcResponse = {
  [pair: string]: KrakenOhlcCandle[] | number;
  last: number;
};

// Trades: [price, volume, time, buy/sell, market/limit, misc]
export type KrakenTradeEntry = [string, string, number, string, string, string, number?];

export interface KrakenTradesResponse {
  [pair: string]: KrakenTradeEntry[] | number;
  last: number;
}

// Order book
export interface KrakenOrderBookLevel {
  price: string;
  volume: string;
  timestamp: number;
}

export interface KrakenDepthResponse {
  [pair: string]: {
    asks: [string, string, number][];
    bids: [string, string, number][];
  };
}
