'use client';

import { useState, useMemo } from 'react';
import { Plus, X, BarChart3, Info } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { setComparePairs } from '@/src/features/compare/store/compare-slice';
import { useKrakenOhlcQuery, useKrakenDashboardQuery } from '@/src/services/kraken/kraken.query';
import { formatCurrency, formatDate, formatVolume } from '@/src/shared/utils/formatters';
import { TrendChip } from '@/src/shared/trend-chip';
import { ApiErrorState } from '@/src/shared/api-error-state';
import { PairSearchInput } from '@/src/features/dashboard/components/pair-search-input';
import { cn } from '@/lib/utils';

const COLORS = ['#818cf8', '#34d399', '#fb923c'];
const MAX_PAIRS = 3;

export function CompareView() {
  const dispatch = useAppDispatch();
  const comparePairs = useAppSelector((s) => s.compare.pairs);

  const { data: dashboardData, isLoading, isError, refetch } = useKrakenDashboardQuery();
  const rows = dashboardData?.rows ?? [];
  const allPairs = rows.map((r) => r.pair);

  const ohlc0 = useKrakenOhlcQuery(comparePairs[0] ?? '', 240);
  const ohlc1 = useKrakenOhlcQuery(comparePairs[1] ?? '', 240);
  const ohlc2 = useKrakenOhlcQuery(comparePairs[2] ?? '', 240);

  const ohlcDataAll = [ohlc0.data ?? [], ohlc1.data ?? [], ohlc2.data ?? []];

  const chartData = useMemo(() => {
    const maxLen = Math.max(...ohlcDataAll.map((d) => d.length));
    if (maxLen === 0) return [];
    return Array.from({ length: maxLen }, (_, i) => {
      const row: Record<string, number | string> = {
        time: ohlcDataAll[0]?.[i]?.time ?? i,
      };
      ohlcDataAll.forEach((dataset, idx) => {
        const first = dataset[0]?.close ?? 1;
        const cur = dataset[i]?.close ?? dataset[dataset.length - 1]?.close ?? first;
        row[`par${idx}`] = ((cur - first) / first) * 100;
      });
      return row;
    });
  }, [ohlc0.data, ohlc1.data, ohlc2.data]);

  const addPair = (pair: string) => {
    if (comparePairs.includes(pair) || comparePairs.length >= MAX_PAIRS) return;
    dispatch(setComparePairs([...comparePairs, pair]));
  };

  const removePair = (pair: string) => {
    dispatch(setComparePairs(comparePairs.filter((p) => p !== pair)));
  };

  if (isError) {
    return (
      <ApiErrorState
        title="Não foi possível carregar os ativos"
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Instrução */}
      <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
          <p className="text-sm text-indigo-200/80">
            Escolha até <strong>3 criptoativos</strong> para comparar o desempenho ao longo do
            tempo. O gráfico mostra o <strong>retorno relativo</strong> — ou seja, quanto cada um
            teria valorizado ou desvalorizado se você tivesse investido no início do período.
          </p>
        </div>
      </div>

      {/* Seletores de par */}
      <div className="flex flex-wrap items-center gap-3">
        {comparePairs.map((pair, i) => (
          <div
            key={pair}
            className="flex items-center gap-2 rounded-xl border px-3 py-2"
            style={{ borderColor: `${COLORS[i]}40`, background: `${COLORS[i]}08` }}
          >
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: COLORS[i] }} />
            <span className="text-sm font-bold" style={{ color: COLORS[i] }}>{pair}</span>
            <button
              onClick={() => removePair(pair)}
              className="text-slate-600 hover:text-slate-300"
              aria-label="Remover"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        {comparePairs.length < MAX_PAIRS && (
          <div className="flex items-center gap-2">
            <Plus className="h-3.5 w-3.5 text-slate-500" />
            <PairSearchInput
              pairs={allPairs.filter((p) => !comparePairs.includes(p))}
              value=""
              onChange={addPair}
              placeholder="Adicionar ativo…"
              className="w-44"
            />
          </div>
        )}
      </div>

      {/* Gráfico */}
      {chartData.length > 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#080f1e] p-5">
          <div className="mb-3 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-sm font-bold text-slate-200">Desempenho comparado</p>
              <p className="text-xs text-slate-600">
                Retorno relativo em % desde o início do período selecionado
              </p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis
                  dataKey="time"
                  tickFormatter={(v) => formatDate(v)}
                  tick={{ fill: '#475569', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tickFormatter={(v) => `${v.toFixed(1)}%`}
                  tick={{ fill: '#475569', fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: '#080f1e',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                  formatter={(value, name) => {
                    const key = String(name ?? '');
                    const idx = parseInt(key.replace('par', ''));
                    const numVal = typeof value === 'number' ? value : 0;
                    return [`${numVal.toFixed(2)}%`, comparePairs[idx] ?? key] as [string, string];
                  }}
                  labelFormatter={(v) => formatDate(v as number)}
                />
                <Legend
                  formatter={(value) => {
                    const idx = parseInt(value.replace('par', ''));
                    return comparePairs[idx] ?? value;
                  }}
                />
                {comparePairs.map((pair, i) => (
                  <Line
                    key={pair}
                    type="monotone"
                    dataKey={`par${i}`}
                    stroke={COLORS[i]}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, strokeWidth: 0 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="flex h-48 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#080f1e] text-center">
          <BarChart3 className="mb-3 h-8 w-8 text-slate-700" />
          <p className="text-sm font-medium text-slate-500">
            {isLoading ? 'Carregando dados…' : 'Adicione pelo menos um ativo para comparar'}
          </p>
        </div>
      )}

      {/* Tabela comparativa */}
      {comparePairs.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080f1e]">
          <div className="border-b border-white/5 px-5 py-4">
            <p className="text-sm font-bold text-slate-200">Comparação direta</p>
            <p className="text-xs text-slate-600">Dados atuais de cada ativo selecionado</p>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['Ativo', 'Preço', 'Variação 24h', 'Volume 24h', 'Máxima', 'Mínima', 'Oscilação'].map(
                  (col) => (
                    <th
                      key={col}
                      className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-[0.15em] text-slate-600"
                    >
                      {col}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {comparePairs.map((pair, i) => {
                const asset = rows.find((r) => r.pair === pair);
                if (!asset) return null;
                return (
                  <tr key={pair} className="border-b border-white/[0.03]">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i] }} />
                        <span className="font-bold" style={{ color: COLORS[i] }}>{asset.symbol}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-mono tabular-nums text-slate-300">
                      {formatCurrency(asset.price)}
                    </td>
                    <td className="px-5 py-3">
                      <TrendChip value={asset.change24hPct} />
                    </td>
                    <td className="px-5 py-3 font-mono text-xs tabular-nums text-slate-400">
                      ${formatVolume(asset.volume24h)}
                    </td>
                    <td className="px-5 py-3 font-mono text-xs tabular-nums text-emerald-400">
                      {formatCurrency(asset.high24h)}
                    </td>
                    <td className="px-5 py-3 font-mono text-xs tabular-nums text-rose-400">
                      {formatCurrency(asset.low24h)}
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-400">
                      {asset.volatility24hPct.toFixed(2)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
