import { BarChart3 } from 'lucide-react';

interface TableEmptyStateProps {
  title?: string;
  description?: string;
}

export function TableEmptyState({
  title = 'Nenhum dado disponível',
  description = 'Não há ativos para exibir no momento.',
}: TableEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <BarChart3 className="mb-3 h-8 w-8 text-slate-700" />
      <p className="text-sm font-semibold text-slate-400">{title}</p>
      <p className="mt-1 text-xs text-slate-600">{description}</p>
    </div>
  );
}
