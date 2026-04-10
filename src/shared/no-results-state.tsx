import { SearchX } from 'lucide-react';

interface NoResultsStateProps {
  query?: string;
  description?: string;
}

export function NoResultsState({ query, description }: NoResultsStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <SearchX className="mb-3 h-8 w-8 text-slate-700" />
      <p className="text-sm font-semibold text-slate-400">
        {query ? `Nenhum resultado para "${query}"` : 'Nenhum resultado encontrado'}
      </p>
      <p className="mt-1 text-xs text-slate-600">
        {description ?? 'Tente um termo diferente ou remova os filtros.'}
      </p>
    </div>
  );
}
