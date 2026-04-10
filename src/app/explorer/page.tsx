import { AppShell } from '@/src/components/layout/app-shell';
import { ExplorerView } from '@/src/features/explorer/components/explorer-view';

export default function ExplorerPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-400">
            Explorador de ativos
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-100">
            Todos os criptoativos disponíveis
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Pesquise, filtre e encontre qualquer ativo. Clique na estrela ★ para
            adicioná-lo à sua lista pessoal.
          </p>
        </div>
        <ExplorerView />
      </div>
    </AppShell>
  );
}
