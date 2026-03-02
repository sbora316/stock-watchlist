export interface StockQuote {
  symbol: string;
  price: number;
  change: number;
  percentChange: number;
  high: number;
  low: number;
}

export interface WatchlistItem {
  id: string;
  symbol: string;
}
