'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { OhlcPoint } from '@/src/types/market';
import { formatCurrency, formatDate, formatTimestamp } from '@/src/shared/utils/formatters';
import { ChartSkeleton } from './chart-skeleton';

interface PriceChartProps {
  data: OhlcPoint[];
  isLoading?: boolean;
  interval?: number;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: OhlcPoint }>;
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;

  return (
    <div className="rounded-xl border border-white/10 bg-[#080f1e] p-3 shadow-2xl shadow-black/50">
      <p className="mb-2 text-[11px] text-slate-500">
        {new Date(point.time * 1000).toLocaleString('pt-BR', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        <span className="text-[11px] text-slate-600">Abertura</span>
        <span className="text-right font-mono text-[11px] text-slate-300">{formatCurrency(point.open)}</span>
        <span className="text-[11px] text-slate-600">Máxima</span>
        <span className="text-right font-mono text-[11px] text-emerald-400">{formatCurrency(point.high)}</span>
        <span className="text-[11px] text-slate-600">Mínima</span>
        <span className="text-right font-mono text-[11px] text-rose-400">{formatCurrency(point.low)}</span>
        <span className="text-[11px] text-slate-600">Fechamento</span>
        <span className="text-right font-mono text-[11px] font-bold text-slate-100">{formatCurrency(point.close)}</span>
      </div>
      {point.volume > 0 && (
        <div className="mt-2 border-t border-white/10 pt-2">
          <span className="text-[11px] text-slate-600">Volume: </span>
          <span className="font-mono text-[11px] text-slate-400">{point.volume.toLocaleString('pt-BR')}</span>
        </div>
      )}
    </div>
  );
}

export function PriceChart({ data, isLoading, interval = 60 }: PriceChartProps) {
  if (isLoading) return <ChartSkeleton />;

  if (!data.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl bg-white/[0.02]">
        <p className="text-sm text-slate-600">Dados do gráfico indisponíveis</p>
      </div>
    );
  }

  const isIntraday = interval <= 60;
  const formatXAxis = isIntraday ? formatTimestamp : formatDate;

  const prices = data.map((d) => d.close);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;
  const yMin = minPrice - priceRange * 0.05;
  const yMax = maxPrice + priceRange * 0.05;

  const firstClose = data[0]?.close ?? 0;
  const lastClose = data[data.length - 1]?.close ?? 0;
  const isPositive = lastClose >= firstClose;

  const strokeColor = isPositive ? '#10b981' : '#f43f5e';
  const gradientId = isPositive ? 'gradGreen' : 'gradRed';

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={strokeColor} stopOpacity={0.15} />
              <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="time"
            tickFormatter={formatXAxis}
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
            minTickGap={60}
          />
          <YAxis
            domain={[yMin, yMax]}
            tickFormatter={(v) => formatCurrency(v)}
            tick={{ fill: '#475569', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={80}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="close"
            stroke={strokeColor}
            strokeWidth={1.5}
            fill={`url(#${gradientId})`}
            dot={false}
            activeDot={{ r: 4, fill: strokeColor, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
