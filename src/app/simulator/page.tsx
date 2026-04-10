import { AppShell } from '@/src/components/layout/app-shell';
import { SimulatorView } from '@/src/features/simulator/components/simulator-view';

export default function SimulatorPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-400">
            Simulador de investimento
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-100">
            E se você tivesse investido?
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Simule quanto teria rendido um investimento em qualquer criptoativo usando dados
            históricos reais. Sem cadastro, sem risco.
          </p>
        </div>
        <SimulatorView />
      </div>
    </AppShell>
  );
}
