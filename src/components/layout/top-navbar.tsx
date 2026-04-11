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
            ? 'border-b border-white/10 bg-[#060d1a]/88 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.28)]'
            : 'bg-transparent'
        )}
      >
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 pt-2 sm:px-6 sm:pt-2 lg:px-8">
          <Link
            href="/"
            className="group flex h-[58px] w-[132px] items-center overflow-hidden"
            aria-label="Volaire"
          >
            <Image
              src="/logo-volaire.png"
              alt="Volaire"
              width={96}
              height={96}
              priority
              className="h-[52px] w-auto origin-left scale-[2.7] translate-y-[2px] object-contain drop-shadow-[0_0_22px_rgba(124,58,237,0.34)] transition-all duration-300 group-hover:scale-[2.78] group-hover:drop-shadow-[0_0_26px_rgba(124,58,237,0.42)]"
            />
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                    active ? 'text-white' : 'text-slate-400 hover:text-white'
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

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MarketStatusPill status={statusData?.status ?? 'unknown'} />
            </div>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-400 transition-all duration-200 hover:border-white/15 hover:bg-white/[0.07] hover:text-white md:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </nav>
      </header>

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
              className="fixed right-0 top-0 z-50 flex h-full w-[86vw] max-w-80 flex-col bg-[#080f1e] px-6 pb-8 pt-6 shadow-2xl"
            >
              <div className="mb-8 flex items-start justify-between">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-[56px] w-[122px] items-center overflow-hidden"
                  aria-label="Volaire"
                >
                  <Image
                    src="/logo-volaire.png"
                    alt="Volaire"
                    width={88}
                    height={88}
                    priority
                    className="h-[46px] w-auto origin-left scale-[2.5] translate-y-[2px] object-contain drop-shadow-[0_0_18px_rgba(124,58,237,0.3)]"
                  />
                </Link>

                <button
                  onClick={() => setMobileOpen(false)}
                  className="mt-1 text-slate-500 transition-colors hover:text-white"
                  aria-label="Fechar menu"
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
                          'flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors',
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
                <p className="mt-1 text-[11px] text-slate-700">
                  Dados atualizados em tempo real
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}