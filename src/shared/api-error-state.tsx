import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ApiErrorStateProps {
  title?: string;
  description?: string;
  message?: string;
  onRetry?: () => void;
}

export function ApiErrorState({ title, description, message, onRetry }: ApiErrorStateProps) {
  return (
    <div className="flex min-h-[200px] flex-col items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/5 p-8 text-center">
      <AlertTriangle className="mb-3 h-8 w-8 text-rose-400" />
      <h3 className="font-semibold text-rose-100">
        {title ?? 'Falha ao carregar dados'}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-rose-200/70">
        {description ?? message ?? 'Não foi possível obter os dados da Kraken agora.'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-2 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-500/20"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Tentar novamente
        </button>
      )}
    </div>
  );
}
