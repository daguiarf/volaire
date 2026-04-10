'use client';

import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  ChevronRight,
  Flame,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { DashboardSkeleton } from '@/src/shared/dashboard-skeleton';
import { ApiErrorState } from '@/src/shared/api-error-state';
import { KpiCard } from '@/src/shared/kpi-card';
import { TrendChip } from '@/src/shared/trend-chip';
import { useDashboardMarketData } from '@/src/features/dashboard/hooks/use-dashboard-market-data';
import { formatCurrency, formatPercentage } from '@/src/shared/utils/formatters';
import { DashboardChartSection } from './dashboard-chart-section';
import { TopMoversCard } from './top-movers-card';
import { MostVolatileCard } from './most-volatile-card';
import { AssetsRankingTable } from './assets-ranking-table';
import { WatchlistPanel } from '@/src/features/watchlist/components/watchlist-panel';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay, ease: 'easeOut' as const },
});

export function DashboardView() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    selectedPair,
    setSelectedPair,
  } = useDashboardMarketData();

  if (isLoading) return <DashboardSkeleton />;

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ApiErrorState
          title="Não conseguimos carregar o mercado agora"
          description={
            error instanceof Error
              ? error.message
              : 'Os dados de mercado estão temporariamente indisponíveis. Tente novamente em instantes.'
          }
          onRetry={refetch}
        />
      </div>
    );
  }

  const sentimentScore = data.marketOverview.average24hChange;
  const isMarketPositive = sentimentScore >= 0;

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#060d1a] via-[#060d1a] to-transparent pb-16 pt-10">
        {/* Background glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          aria-hidden
          style={{
            background: isMarketPositive
              ? 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(16,185,129,0.12), transparent)'
              : 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(244,63,94,0.10), transparent)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp(0)} className="mb-10 text-center">
            <div
              className={[
                'mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium',
                isMarketPositive
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-300',
              ].join(' ')}
            >
              {isMarketPositive ? (
                <TrendingUp className="h-3.5 w-3.5" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5" />
              )}
              Mercado {isMarketPositive ? 'em alta' : 'em queda'} hoje ·{' '}
              {formatPercentage(sentimentScore)} em média
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Como está o mercado{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                agora?
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-400">
              Acompanhe os principais criptoativos em tempo real. Sem jargões — tudo explicado de
              forma simples para você tomar decisões com mais confiança.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/explorer"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/40"
              >
                Explorar ativos
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link
                href="/simulator"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-all hover:bg-white/[0.08]"
              >
                Simular investimento
              </Link>
            </div>
          </motion.div>

          {/* KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Ativos disponíveis',
                value: String(data.marketOverview.trackedAssets),
                description: 'Criptomoedas monitoradas em tempo real',
                icon: BarChart3,
                tone: 'default' as const,
                delay: 0.1,
              },
              {
                title: 'Variação geral hoje',
                value: formatPercentage(data.marketOverview.average24hChange),
                description: 'Média de todas as moedas nas últimas 24h',
                icon: Activity,
                tone: data.marketOverview.average24hChange >= 0 ? ('success' as const) : ('danger' as const),
                delay: 0.15,
              },
              {
                title: 'Maior valorização',
                value: formatPercentage(data.marketOverview.topGainer.change24h),
                description: data.marketOverview.topGainer.symbol,
                icon: ArrowUpRight,
                tone: 'success' as const,
                delay: 0.2,
              },
              {
                title: 'Maior queda',
                value: formatPercentage(data.marketOverview.topLoser.change24h),
                description: data.marketOverview.topLoser.symbol,
                icon: ArrowDownRight,
                tone: 'danger' as const,
                delay: 0.25,
              },
            ].map(({ delay, ...props }) => (
              <motion.div key={props.title} {...fadeUp(delay)}>
                <KpiCard {...props} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main content ── */}
      <div className="mx-auto max-w-7xl space-y-6 px-4 pb-16 sm:px-6 lg:px-8">

        {/* Chart + Sidebar */}
        <motion.div {...fadeUp(0.3)} className="grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <DashboardChartSection
              selectedPair={selectedPair}
              onSelectPair={setSelectedPair}
              pairs={data.chartPairs}
              chartData={data.selectedAssetHistory}
              currentPrice={data.selectedAssetSummary.price}
              change24h={data.selectedAssetSummary.change24h}
              volume24h={data.selectedAssetSummary.volume24h}
              high24h={data.selectedAssetSummary.high24h}
              low24h={data.selectedAssetSummary.low24h}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <TopMoversCard
                title="Maiores altas do dia"
                items={data.topGainers}
                variant="gainers"
              />
              <TopMoversCard
                title="Maiores quedas do dia"
                items={data.topLosers}
                variant="losers"
              />
            </div>

            <MostVolatileCard items={data.mostVolatile} />
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Market health */}
            <div className="rounded-2xl border border-white/10 bg-[#080f1e] p-5">
              <div className="mb-4 flex items-center gap-3">
                <div
                  className={[
                    'flex h-9 w-9 items-center justify-center rounded-xl',
                    isMarketPositive ? 'bg-emerald-500/10' : 'bg-rose-500/10',
                  ].join(' ')}
                >
                  <ShieldCheck
                    className={['h-5 w-5', isMarketPositive ? 'text-emerald-400' : 'text-rose-400'].join(' ')}
                  />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Saúde do mercado</p>
                  <p className="text-sm font-semibold text-slate-100">
                    {isMarketPositive ? 'Mercado otimista' : 'Mercado cauteloso'}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-slate-600">
                    Ativo selecionado
                  </p>
                  <p className="mt-1.5 text-xl font-bold tabular-nums text-slate-100">
                    {formatCurrency(data.selectedAssetSummary.price)}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <TrendChip value={data.selectedAssetSummary.change24h} />
                    <span className="text-xs text-slate-600">
                      {data.selectedAssetSummary.symbol}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                  <div className="flex items-start gap-2">
                    <Flame className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <p className="text-xs leading-relaxed text-slate-400">
                      <span className="font-medium text-amber-100">Dica: </span>
                      Prefira ativos com alto volume e baixo spread para comprar ou vender
                      mais facilmente, especialmente em momentos de instabilidade.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                    <p className="text-[10px] text-slate-600">Em alta</p>
                    <p className="mt-1 text-lg font-bold text-emerald-400">
                      {data.topGainers.length}
                    </p>
                    <p className="text-[10px] text-slate-600">moedas</p>
                  </div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                    <p className="text-[10px] text-slate-600">Em queda</p>
                    <p className="mt-1 text-lg font-bold text-rose-400">
                      {data.topLosers.length}
                    </p>
                    <p className="text-[10px] text-slate-600">moedas</p>
                  </div>
                </div>
              </div>
            </div>

            <WatchlistPanel compact />
          </div>
        </motion.div>

        {/* Full table */}
        <motion.section {...fadeUp(0.4)} className="rounded-2xl border border-white/10 bg-[#080f1e] p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                Ranking completo
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-100">
                Todos os ativos
              </h2>
              <p className="text-xs text-slate-500">
                Ordenado por volume de negociação — quanto maior, mais transações acontecem neste ativo
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
              <Zap className="h-3.5 w-3.5 text-indigo-400" />
              <span className="text-xs text-slate-400">Atualizado em tempo real</span>
            </div>
          </div>

          <AssetsRankingTable assets={data.ranking} />

          <div className="mt-4 flex justify-center">
            <Link
              href="/explorer"
              className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-300"
            >
              Ver todos os ativos no Explorer
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.section>

        {/* Educational footer strip */}
        <motion.section
          {...fadeUp(0.5)}
          className="grid gap-4 sm:grid-cols-3"
        >
          {[
            {
              icon: BarChart3,
              title: 'O que é variação 24h?',
              body: 'Mostra o quanto o preço de uma moeda subiu ou caiu nas últimas 24 horas. Ex: +5% significa que valorizou 5% no dia.',
            },
            {
              icon: Zap,
              title: 'O que é volatilidade?',
              body: 'Indica o quanto o preço oscilou durante o dia. Alta volatilidade = preço muda muito. Baixa = mais estável.',
            },
            {
              icon: Activity,
              title: 'O que é volume?',
              body: 'Quantidade negociada em 24h. Alto volume significa que muita gente está comprando e vendendo, o que facilita suas transações.',
            },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-5"
            >
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/10">
                <Icon className="h-4 w-4 text-indigo-400" />
              </div>
              <p className="mb-2 text-sm font-semibold text-slate-200">{title}</p>
              <p className="text-xs leading-relaxed text-slate-500">{body}</p>
            </div>
          ))}
        </motion.section>
      </div>
    </div>
  );
}
