'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/src/config/site';
import { MarketStatusPill } from '@/src/shared/market-status-pill';
import { useKrakenStatusQuery } from '@/src/services/kraken/kraken.query';

export function TopNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: statusData } = useKrakenStatusQuery();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 z-50 w-full transition-all duration-300',
          scrolled
            ? 'border-b border-white/10 bg-[#060d1a]/90 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'bg-transparent'
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center">
            <div className="rounded-xl bg-[#0A0A0F] p-1 ring-1 ring-white/10 transition-all duration-200 group-hover:ring-[#7C3AED]/60 group-hover:shadow-[0_0_16px_rgba(124,58,237,0.4)]">
              <Image
                src="/logo-volaire.png"
                alt="Volaire"
                width={36}
                height={36}
                className="transition-transform duration-200 group-hover:scale-105"
                priority
              />
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-1 md:flex">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'text-white'
                      : 'text-slate-400 hover:text-white'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl bg-white/10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MarketStatusPill status={statusData?.status ?? 'unknown'} />
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-400 transition-colors hover:text-white md:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
              className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col bg-[#080f1e] px-6 py-8 shadow-2xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="rounded-xl bg-[#0A0A0F] p-1 ring-1 ring-white/10">
                    <Image
                      src="/logo-volaire.png"
                      alt="Volaire"
                      width={32}
                      height={32}
                    />
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-slate-500 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 space-y-1">
                {siteConfig.nav.map((item, i) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          'flex items-center gap-3 rounded-xl px-4 py-3 transition-colors',
                          active
                            ? 'bg-indigo-500/20 text-indigo-300'
                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">{item.label}</p>
                          <p className="text-[11px] text-slate-600">{item.description}</p>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="border-t border-white/5 pt-4">
                <MarketStatusPill status={statusData?.status ?? 'unknown'} />
                <p className="mt-1 text-[11px] text-slate-700">Dados atualizados em tempo real</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
