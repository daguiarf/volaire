import { AppShell } from '@/src/components/layout/app-shell';
import { StatusView } from '@/src/features/status/components/status-view';

export default function StatusPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-400">
            Status do sistema
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-100">
            Disponibilidade e saúde
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Verifique se os dados de mercado estão sendo atualizados normalmente.
          </p>
        </div>
        <StatusView />
      </div>
    </AppShell>
  );
}
