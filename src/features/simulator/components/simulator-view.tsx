'use client';

import { useState, useMemo } from 'react';
import { Calculator, TrendingUp, DollarSign, Info, ChevronRight } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useKrakenOhlcQuery, useKrakenDashboardQuery } from '@/src/services/kraken/kraken.query';
import { PairSearchInput } from '@/src/features/dashboard/components/pair-search-input';
import { formatCurrency, formatDate, formatVolume, formatPercentage } from '@/src/shared/utils/formatters';
import { TrendChip } from '@/src/shared/trend-chip';
import { cn } from '@/lib/utils';

export function SimulatorView() {
  const [pair, setPair] = useState('XBTUSD');
  const [amount, setAmount] = useState('1000');

  const { data: dashboardData } = useKrakenDashboardQuery();
  const { data: ohlcData, isLoading } = useKrakenOhlcQuery(pair, 1440);

  const allPairs = dashboardData?.rows.map((r) => r.pair) ?? [];
  const selectedAsset = dashboardData?.rows.find((r) => r.pair === pair);

  const simulation = useMemo(() => {
    if (!ohlcData || ohlcData.length < 2) return null;
    const principal = parseFloat(amount) || 0;
    if (!principal) return null;

    const entryPrice = ohlcData[0].close;
    const exitPrice = ohlcData[ohlcData.length - 1].close;
    const shares = principal / entryPrice;
    const currentValue = shares * exitPrice;
    const profitLoss = currentValue - principal;
    const returnPct = ((exitPrice - entryPrice) / entryPrice) * 100;

    const portfolioOverTime = ohlcData.map((candle) => ({
      time: candle.time,
      valor: (principal / entryPrice) * candle.close,
    }));

    return { principal, shares, entryPrice, exitPrice, currentValue, profitLoss, returnPct, portfolioOverTime };
  }, [ohlcData, amount]);

  const isPositive = (simulation?.returnPct ?? 0) >= 0;

  return (
    <div className="space-y-6">
      {/* Explicação */}
      <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
          <p className="text-sm text-indigo-200/80">
            Este simulador usa dados históricos reais de preços. Escolha um ativo, informe quanto
            você teria investido e veja como o dinheiro teria se comportado ao longo do último período.
            <strong className="text-indigo-300"> Isso não é uma recomendação de investimento.</strong>
          </p>
        </div>
      </div>

      {/* Entradas */}
      <div className="rounded-2xl border border-white/10 bg-[#080f1e] p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10">
            <Calculator className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-200">Configure sua simulação</p>
            <p className="text-xs text-slate-600">Escolha o ativo e o valor que deseja simular</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
              Criptoativo
            </label>
            <PairSearchInput pairs={allPairs} value={pair} onChange={setPair} className="w-full" />
            {selectedAsset && (
              <div className="mt-2 flex items-center gap-2">
                <span className="font-mono text-xs text-slate-500">
                  {formatCurrency(selectedAsset.price)}
                </span>
                <TrendChip value={selectedAsset.change24hPct} />
              </div>
            )}
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
              Valor investido (em dólares)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="100"
                placeholder="Ex: 1000"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pl-9 pr-4 text-sm text-slate-200 placeholder:text-slate-600 outline-none transition-colors focus:border-white/20"
              />
            </div>
            <p className="mt-1 text-[11px] text-slate-600">
              Quanto você teria investido no início do período
            </p>
          </div>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="h-48 animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]" />
      )}

      {/* Resultados */}
      {simulation && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                label: 'Valor atual da carteira',
                hint: 'Quanto valeria hoje o seu investimento',
                value: formatCurrency(simulation.currentValue),
                tone: isPositive,
              },
              {
                label: isPositive ? 'Lucro obtido' : 'Prejuízo acumulado',
                hint: 'Diferença entre o valor atual e o valor investido',
                value: (simulation.profitLoss >= 0 ? '+' : '') + formatCurrency(simulation.profitLoss),
                tone: isPositive,
              },
              {
                label: 'Retorno total',
                hint: 'Percentual de ganho ou perda no período',
                value: formatPercentage(simulation.returnPct),
                tone: isPositive,
              },
            ].map(({ label, hint, value, tone }) => (
              <div
                key={label}
                className={cn(
                  'rounded-2xl border p-5',
                  tone
                    ? 'border-emerald-500/20 bg-emerald-500/5'
                    : 'border-rose-500/20 bg-rose-500/5'
                )}
              >
                <p className="text-xs text-slate-500">{label}</p>
                <p
                  className={cn(
                    'mt-2 text-2xl font-bold tabular-nums',
                    tone ? 'text-emerald-400' : 'text-rose-400'
                  )}
                >
                  {value}
                </p>
                <p className="mt-1 text-[11px] text-slate-600">{hint}</p>
              </div>
            ))}
          </div>

          {/* Gráfico de evolução */}
          <div className="rounded-2xl border border-white/10 bg-[#080f1e] p-5">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-slate-500" />
              <div>
                <p className="text-sm font-bold text-slate-200">Evolução da carteira</p>
                <p className="text-xs text-slate-600">
                  Como R$ {parseFloat(amount).toLocaleString('pt-BR')} investidos em {pair} teriam se comportado ao longo do tempo
                </p>
              </div>
            </div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={simulation.portfolioOverTime} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="simGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isPositive ? '#10b981' : '#f43f5e'} stopOpacity={0.2} />
                      <stop offset="95%" stopColor={isPositive ? '#10b981' : '#f43f5e'} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis
                    dataKey="time"
                    tickFormatter={formatDate}
                    tick={{ fill: '#475569', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tickFormatter={(v) => `$${formatVolume(v)}`}
                    tick={{ fill: '#475569', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    width={72}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#080f1e',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                    formatter={(v) => [formatCurrency(typeof v === 'number' ? v : 0), 'Valor da carteira'] as [string, string]}
                    labelFormatter={(v) => formatDate(v as number)}
                  />
                  <Area
                    type="monotone"
                    dataKey="valor"
                    stroke={isPositive ? '#10b981' : '#f43f5e'}
                    strokeWidth={2}
                    fill="url(#simGrad)"
                    dot={false}
                    activeDot={{ r: 4, strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/5 pt-4 sm:grid-cols-4">
              {[
                { label: 'Preço de entrada', value: formatCurrency(simulation.entryPrice) },
                { label: 'Preço atual', value: formatCurrency(simulation.exitPrice) },
                { label: 'Unidades obtidas', value: simulation.shares.toFixed(8) },
                { label: 'Capital investido', value: formatCurrency(simulation.principal) },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[11px] text-slate-600">{label}</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-slate-300">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
            <p className="text-xs leading-relaxed text-amber-200/70">
              ⚠️ <strong className="text-amber-300">Atenção:</strong> Este simulador usa dados históricos e não garante resultados futuros.
              Criptoativos são ativos de alto risco. Sempre consulte um profissional antes de investir.
            </p>
          </div>
        </>
      )}

      {!simulation && !isLoading && (
        <div className="flex h-40 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#080f1e] text-center">
          <ChevronRight className="mb-2 h-6 w-6 text-slate-700" />
          <p className="text-sm text-slate-500">
            Insira um valor acima para ver a simulação
          </p>
        </div>
      )}
    </div>
  );
}
