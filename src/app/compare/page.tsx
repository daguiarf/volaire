import { AppShell } from '@/src/components/layout/app-shell';
import { CompareView } from '@/src/features/compare/components/compare-view';

export default function ComparePage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-400">
            Comparador de ativos
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-100">
            Compare criptoativos lado a lado
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Adicione até 3 ativos e veja como eles se comportaram ao mesmo tempo.
            Ótimo para decidir em qual investir.
          </p>
        </div>
        <CompareView />
      </div>
    </AppShell>
  );
}
