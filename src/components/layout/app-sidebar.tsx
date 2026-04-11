'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/src/config/site';

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/5 bg-white/[0.02] lg:block">
      <div className="px-6 py-6">
        <div className="flex items-center gap-3">
          <Image src="/logo-volaire.png" alt="Volaire" width={32} height={32} priority />
          <span className="text-xl font-semibold tracking-wide">{siteConfig.name}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">Crypto intelligence terminal</p>
      </div>

      <nav className="space-y-1 px-3">
        {siteConfig.nav.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'block rounded-xl px-3 py-2 text-sm transition-colors',
                active
                  ? 'bg-white/10 text-white'
                  : 'text-muted-foreground hover:bg-white/5 hover:text-white'
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}