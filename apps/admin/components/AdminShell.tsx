import Link from 'next/link';
import type { ReactNode } from 'react';

import { getApiBaseUrl } from '@/lib/get-api-base-url';

export type AdminShellProps = {
  children: ReactNode;
};

export function AdminShell({ children }: AdminShellProps) {
  const apiUrl = getApiBaseUrl();

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">Camino de Conciencia</p>
            <Link href="/programs" className="text-lg font-semibold hover:underline">
              Editorial
            </Link>
          </div>
          <nav>
            <Link
              href="/programs"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
              Programas
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>

      <footer className="border-t border-zinc-200 bg-white px-6 py-3 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="mx-auto max-w-5xl text-xs text-zinc-500">
          API:{' '}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">{apiUrl}</code>
        </p>
      </footer>
    </div>
  );
}