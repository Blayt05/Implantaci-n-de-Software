'use client';

import Link from 'next/link';
import { Bell, Grid2X2, Search, Sparkles } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { navigation } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-500 via-orange-400 to-amber-300 text-white shadow-soft">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <p className="font-display text-lg font-semibold text-slate-900">Implantación</p>
              <p className="text-xs text-slate-500">Software Dashboard</p>
            </div>
          </Link>

          <div className="hidden flex-1 items-center justify-center px-4 md:flex">
            <label className="flex w-full max-w-xl items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-sm">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                placeholder="Search for anything..."
                aria-label="Search"
              />
            </label>
          </div>

          <div className="flex items-center gap-4">
            <button className="grid h-11 w-11 place-items-center rounded-2xl border border-border bg-white text-slate-600 shadow-sm transition hover:bg-slate-50">
              <Bell className="h-5 w-5" />
            </button>
            <div className="hidden items-center gap-3 rounded-2xl border border-border bg-white px-3 py-2 shadow-sm sm:flex">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-slate-900 to-slate-500" />
              <div className="leading-tight">
                <p className="text-sm font-semibold text-slate-900">Dev Engineer</p>
                <p className="text-xs text-slate-500">México</p>
              </div>
            </div>
            <div className="grid h-11 w-11 place-items-center rounded-full border border-border bg-slate-100 text-slate-500 md:hidden">
              <Grid2X2 className="h-5 w-5" />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="border-r border-white/60 bg-white/75 px-4 py-6 backdrop-blur-xl">
          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn('nav-item', active && 'nav-item-active')}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
