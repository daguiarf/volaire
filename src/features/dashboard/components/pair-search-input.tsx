'use client';

import { Search, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface PairSearchInputProps {
  pairs: string[];
  value: string;
  onChange: (pair: string) => void;
  placeholder?: string;
  className?: string;
}

export function PairSearchInput({
  pairs,
  value,
  onChange,
  placeholder = 'Buscar par…',
  className,
}: PairSearchInputProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = query
    ? pairs.filter((p) => p.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
    : pairs.slice(0, 8);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className={cn('relative', className)}>
      <div
        className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm transition-colors hover:border-white/20"
        onClick={() => setOpen((v) => !v)}
      >
        <Search className="h-3.5 w-3.5 shrink-0 text-slate-500" />
        <span className="min-w-0 flex-1 font-semibold text-slate-200">{value}</span>
        {open && (
          <X
            className="h-3.5 w-3.5 shrink-0 text-slate-500"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
              setQuery('');
            }}
          />
        )}
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-xl border border-white/10 bg-[#080f1e] shadow-2xl shadow-black/60">
          <div className="border-b border-white/10 p-2">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent px-1 py-1 text-sm text-slate-200 placeholder:text-slate-600 outline-none"
            />
          </div>
          <ul className="max-h-48 overflow-y-auto py-1">
            {filtered.length > 0 ? (
              filtered.map((pair) => (
                <li key={pair}>
                  <button
                    className={cn(
                      'flex w-full items-center px-3 py-2 text-sm transition-colors hover:bg-white/5',
                      pair === value ? 'text-indigo-400' : 'text-slate-300'
                    )}
                    onClick={() => {
                      onChange(pair);
                      setOpen(false);
                      setQuery('');
                    }}
                  >
                    {pair}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-3 py-3 text-center text-xs text-slate-600">
                Nenhum par encontrado
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
