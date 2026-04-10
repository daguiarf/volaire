export interface Trade {
  price: number;
  volume: number;
  time: number;
  side: 'buy' | 'sell';
  type: 'market' | 'limit';
}

export interface OrderBookLevel {
  price: number;
  volume: number;
  timestamp: number;
}

export interface OrderBook {
  asks: OrderBookLevel[];
  bids: OrderBookLevel[];
}
