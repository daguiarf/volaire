'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import type { OhlcPoint } from '@/src/types/market';
import { useKrakenOhlcQuery } from '@/src/services/kraken/kraken.query';
import { formatCurrency, formatVolume } from '@/src/shared/utils/formatters';
import { TrendChip } from '@/src/shared/trend-chip';
import { PriceChart } from './price-chart';
import { PairSearchInput } from './pair-search-input';
import { TimeRangeTabs, TIME_RANGE_INTERVALS, type TimeRange } from './time-range-tabs';

interface DashboardChartSectionProps {
  selectedPair: string;
  onSelectPair: (pair: string) => void;
  pairs: string[];
  chartData: OhlcPoint[];
  currentPrice: number;
  change24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
}

export function DashboardChartSection({
  selectedPair,
  onSelectPair,
  pairs,
  chartData,
  currentPrice,
  change24h,
  volume24h,
  high24h,
  low24h,
}: DashboardChartSectionProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>('1D');
  const interval = TIME_RANGE_INTERVALS[timeRange];

  const { data: ohlcData, isLoading } = useKrakenOhlcQuery(selectedPair, interval);
  const displayData = ohlcData ?? chartData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl border border-white/10 bg-[#080f1e] p-5"
    >
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <PairSearchInput
            pairs={pairs}
            value={selectedPair}
            onChange={onSelectPair}
            className="w-40"
          />
          <div>
            <p className="text-2xl font-bold tabular-nums text-slate-100">
              {formatCurrency(currentPrice)}
            </p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <TrendChip value={change24h} />
              <span className="text-xs text-slate-600">nas últimas 24h</span>
            </div>
          </div>
        </div>

        <TimeRangeTabs value={timeRange} onChange={setTimeRange} />
      </div>

      {/* Stats */}
      <div className="mb-4 grid grid-cols-3 gap-3">
        {[
          {
            label: 'Volume negociado',
            hint: 'Quanto foi movimentado nas últimas 24h',
            value: `$${formatVolume(volume24h)}`,
          },
          {
            label: 'Máxima do dia',
            hint: 'Preço mais alto registrado hoje',
            value: formatCurrency(high24h),
          },
          {
            label: 'Mínima do dia',
            hint: 'Preço mais baixo registrado hoje',
            value: formatCurrency(low24h),
          },
        ].map(({ label, hint, value }) => (
          <div
            key={label}
            className="group relative rounded-xl border border-white/5 bg-white/[0.02] p-2.5"
          >
            <div className="flex items-center gap-1">
              <p className="text-[11px] text-slate-600">{label}</p>
              <Info className="h-2.5 w-2.5 text-slate-700 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-200">{value}</p>
            <p className="absolute -top-8 left-0 z-10 hidden w-48 rounded-lg border border-white/10 bg-[#080f1e] p-2 text-[10px] leading-tight text-slate-400 shadow-xl group-hover:block">
              {hint}
            </p>
          </div>
        ))}
      </div>

      <PriceChart data={displayData} isLoading={isLoading} interval={interval} />
    </motion.div>
  );
}
