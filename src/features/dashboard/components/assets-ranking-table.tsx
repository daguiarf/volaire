'use client';

import type { MarketAssetRow } from '@/src/types/market';
import { formatCurrency, formatVolume } from '@/src/shared/utils/formatters';
import { TrendChip } from '@/src/shared/trend-chip';
import { VolatilityBadge } from '@/src/shared/volatility-badge';
import { TableEmptyState } from '@/src/shared/table-empty-state';

interface AssetsRankingTableProps {
  assets: MarketAssetRow[];
}

export function AssetsRankingTable({ assets }: AssetsRankingTableProps) {
  if (!assets.length) return <TableEmptyState />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr className="border-b border-white/5">
            {[
              { col: '#', hint: '' },
              { col: 'Ativo', hint: 'Nome do criptoativo' },
              { col: 'Preço atual', hint: '' },
              { col: 'Variação 24h', hint: 'Quanto o preço mudou hoje' },
              { col: 'Volume', hint: 'Total negociado em 24h' },
              { col: 'Oscilação', hint: 'Nível de variação do preço' },
              { col: 'Spread', hint: 'Diferença entre compra e venda' },
            ].map(({ col }) => (
              <th
                key={col}
                className="pb-2.5 pt-1 text-left text-[11px] font-medium uppercase tracking-[0.15em] text-slate-600"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {assets.map((asset, i) => (
            <tr
              key={asset.pair}
              className="group border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
            >
              <td className="py-3 text-xs text-slate-700">{i + 1}</td>
              <td className="py-3">
                <div>
                  <p className="font-bold text-slate-200">{asset.symbol}</p>
                  <p className="text-[11px] text-slate-600">{asset.base} / {asset.quote}</p>
                </div>
              </td>
              <td className="py-3 font-mono tabular-nums text-slate-300">
                {formatCurrency(asset.price)}
              </td>
              <td className="py-3">
                <TrendChip value={asset.change24hPct} />
              </td>
              <td className="py-3 font-mono text-xs tabular-nums text-slate-400">
                ${formatVolume(asset.volume24h)}
              </td>
              <td className="py-3">
                <VolatilityBadge value={asset.volatility24hPct} />
              </td>
              <td className="py-3 font-mono text-xs tabular-nums text-slate-500">
                {asset.spreadPct.toFixed(3)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
