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
      <div className="px-6 pb-6 pt-8">
        <div className="flex items-center">
          <Link
            href="/"
            className="group flex h-[60px] w-[132px] items-center overflow-hidden"
            aria-label="Volaire"
          >
            <Image
              src="/logo-volaire.png"
              alt="Volaire"
              width={96}
              height={96}
              priority
              className="h-[52px] w-auto origin-left scale-[2.7] translate-y-[2px] object-contain drop-shadow-[0_0_22px_rgba(124,58,237,0.3)] transition-all duration-300 group-hover:scale-[2.78] group-hover:drop-shadow-[0_0_26px_rgba(124,58,237,0.38)]"
            />
          </Link>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          Crypto intelligence terminal
        </p>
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