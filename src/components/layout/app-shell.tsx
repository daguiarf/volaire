import { PropsWithChildren } from 'react';
import { TopNavbar } from './top-navbar';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen">
      <TopNavbar />
      <main className="pt-16">
        {children}
      </main>
    </div>
  );
}
