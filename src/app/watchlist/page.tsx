import { AppShell } from '@/src/components/layout/app-shell';
import { WatchlistView } from '@/src/features/watchlist/components/watchlist-view';

export default function WatchlistPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-400">
            Minha lista
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-100">
            Ativos que estou acompanhando
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Sua lista é salva automaticamente neste dispositivo. Adicione ativos no Explorer
            clicando na estrela ★.
          </p>
        </div>
        <WatchlistView />
      </div>
    </AppShell>
  );
}
