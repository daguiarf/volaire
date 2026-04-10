'use client';

import { CheckCircle2, AlertCircle, RefreshCw, Wifi, Clock, Server } from 'lucide-react';
import { motion } from 'framer-motion';
import { useKrakenStatusQuery, useKrakenDashboardQuery } from '@/src/services/kraken/kraken.query';
import { MarketStatusPill } from '@/src/shared/market-status-pill';

const statusLabels: Record<string, { title: string; description: string }> = {
  online: {
    title: 'Tudo funcionando normalmente',
    description: 'Os dados de mercado estão sendo atualizados em tempo real sem nenhuma intercorrência.',
  },
  maintenance: {
    title: 'Sistema em manutenção',
    description: 'Estamos realizando atualizações. Os dados podem estar temporariamente indisponíveis.',
  },
  unknown: {
    title: 'Verificando disponibilidade…',
    description: 'Aguardando resposta do servidor de dados.',
  },
};

function InfoRow({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/[0.04] py-3.5 last:border-0">
      <p className="text-sm text-slate-400">{label}</p>
      <div className="text-right">
        <p className="text-sm font-semibold text-slate-200">{value}</p>
        {sub && <p className="mt-0.5 text-xs text-slate-600">{sub}</p>}
      </div>
    </div>
  );
}

export function StatusView() {
  const statusQuery = useKrakenStatusQuery();
  const dashboardQuery = useKrakenDashboardQuery();

  const status = statusQuery.data;
  const normalized = status?.status?.toLowerCase() ?? 'unknown';
  const isOnline = normalized === 'online';
  const totalPairs = dashboardQuery.data?.rows.length ?? 0;
  const statusInfo = statusLabels[normalized] ?? statusLabels.unknown;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Card principal */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-2xl border border-white/10 bg-[#080f1e]"
      >
        <div
          className="h-1.5 w-full"
          style={{
            background: isOnline
              ? 'linear-gradient(90deg, #10b981, #34d399)'
              : 'linear-gradient(90deg, #f43f5e, #fb7185)',
          }}
        />
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-600">
                Disponibilidade do sistema
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-100">Central de status</h2>
            </div>
            <button
              onClick={() => statusQuery.refetch()}
              disabled={statusQuery.isFetching}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-200 disabled:opacity-50"
            >
              <RefreshCw className={['h-3 w-3', statusQuery.isFetching ? 'animate-spin' : ''].join(' ')} />
              Verificar
            </button>
          </div>

          <div className="mt-5 flex items-start gap-4">
            <div
              className={[
                'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
                isOnline ? 'bg-emerald-500/10' : 'bg-rose-500/10',
              ].join(' ')}
            >
              {isOnline ? (
                <CheckCircle2 className="h-6 w-6 text-emerald-400" />
              ) : (
                <AlertCircle className="h-6 w-6 text-rose-400" />
              )}
            </div>
            <div>
              <p className={['text-base font-bold', isOnline ? 'text-emerald-300' : 'text-rose-300'].join(' ')}>
                {statusInfo.title}
              </p>
              <p className="mt-1 text-sm text-slate-500">{statusInfo.description}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <MarketStatusPill status={status?.status ?? 'unknown'} />
          </div>
        </div>
      </motion.div>

      {/* Detalhes */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="rounded-2xl border border-white/10 bg-[#080f1e] p-5"
      >
        <div className="mb-1 flex items-center gap-2">
          <Server className="h-4 w-4 text-slate-600" />
          <p className="text-sm font-bold text-slate-200">Informações do sistema</p>
        </div>
        <p className="mb-4 text-xs text-slate-600">
          Detalhes técnicos sobre a disponibilidade e configuração atual
        </p>

        <InfoRow label="Status atual" value={isOnline ? 'Operacional' : (status?.status ?? '—')} />
        <InfoRow
          label="Última verificação"
          value={status?.timestamp ? new Date(status.timestamp).toLocaleString('pt-BR') : '—'}
        />
        <InfoRow
          label="Ativos monitorados"
          value={totalPairs > 0 ? `${totalPairs} pares` : '—'}
          sub="Total de criptoativos com dados disponíveis"
        />
        <InfoRow label="Atualização de preços" value="A cada 60 segundos" sub="Os dados são atualizados automaticamente" />
        <InfoRow label="Tipo de acesso" value="Somente leitura" sub="Dados públicos, sem necessidade de conta" />
      </motion.div>

      {/* Recursos monitorados */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        className="rounded-2xl border border-white/10 bg-[#080f1e] p-5"
      >
        <div className="mb-4 flex items-center gap-2">
          <Wifi className="h-4 w-4 text-slate-600" />
          <p className="text-sm font-bold text-slate-200">Dados disponíveis</p>
        </div>

        <div className="space-y-2">
          {[
            { title: 'Preços em tempo real', desc: 'Cotação, variação, máxima e mínima do dia' },
            { title: 'Histórico de preços', desc: 'Gráficos de velas de 1 hora até 3 semanas' },
            { title: 'Volume de negociação', desc: 'Total movimentado nas últimas 24 horas' },
            { title: 'Livro de ordens', desc: 'Ofertas de compra e venda em tempo real' },
            { title: 'Histórico de negociações', desc: 'Últimas transações realizadas' },
            { title: 'Informações dos ativos', desc: 'Detalhes de todos os pares disponíveis' },
          ].map(({ title, desc }) => (
            <div
              key={title}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-3"
            >
              <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
              <div>
                <p className="text-sm font-medium text-slate-300">{title}</p>
                <p className="text-[11px] text-slate-600">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Atualização automática */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.3 }}
        className="flex items-center justify-center gap-2 text-xs text-slate-700"
      >
        <Clock className="h-3 w-3" />
        Status verificado automaticamente a cada 60 segundos
      </motion.div>
    </div>
  );
}
