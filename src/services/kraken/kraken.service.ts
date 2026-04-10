import { apiClient } from '../http/api-client';
import {
  KrakenAssetPairsResponse,
  KrakenAssetsResponse,
  KrakenDepthResponse,
  KrakenOhlcResponse,
  KrakenResponse,
  KrakenSystemStatusResponse,
  KrakenTickerResponse,
  KrakenTradesResponse,
} from './kraken.types';

export const krakenService = {
  async getSystemStatus() {
    const { data } = await apiClient.get<KrakenResponse<KrakenSystemStatusResponse>>(
      '/SystemStatus'
    );
    return data.result;
  },

  async getAssets() {
    const { data } = await apiClient.get<KrakenResponse<KrakenAssetsResponse>>('/Assets');
    return data.result;
  },

  async getAssetPairs() {
    const { data } = await apiClient.get<KrakenResponse<KrakenAssetPairsResponse>>(
      '/AssetPairs'
    );
    return data.result;
  },

  async getTicker(pair?: string) {
    const { data } = await apiClient.get<KrakenResponse<KrakenTickerResponse>>('/Ticker', {
      params: pair ? { pair } : undefined,
    });
    return data.result;
  },

  async getOhlc(pair: string, interval = 60, since?: number) {
    const { data } = await apiClient.get<KrakenResponse<KrakenOhlcResponse>>('/OHLC', {
      params: {
        pair,
        interval,
        ...(since ? { since } : {}),
      },
    });
    return data.result;
  },

  async getRecentTrades(pair: string, count = 50) {
    const { data } = await apiClient.get<KrakenResponse<KrakenTradesResponse>>('/Trades', {
      params: { pair, count },
    });
    return data.result;
  },

  async getOrderBook(pair: string, count = 25) {
    const { data } = await apiClient.get<KrakenResponse<KrakenDepthResponse>>('/Depth', {
      params: { pair, count },
    });
    return data.result;
  },
};
