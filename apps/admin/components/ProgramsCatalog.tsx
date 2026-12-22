'use client';

import type { EditorialProgramCatalogEntry } from '@camino/contracts';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

import { fetchEditorialPrograms } from '@/lib/content-api';

type Phase =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; programs: EditorialProgramCatalogEntry[]; apiUrl: string };

function sortByJourney(programs: EditorialProgramCatalogEntry[]): EditorialProgramCatalogEntry[] {
  return [...programs].sort((a, b) => a.journeyOrder - b.journeyOrder);
}

async function loadPrograms(): Promise<Phase> {
  const result = await fetchEditorialPrograms();
  if (!result.ok) {
    return { kind: 'error', message: result.message };
  }
  return {
    kind: 'ready',
    programs: sortByJourney(result.data.programs),
    apiUrl: result.url.replace(/\/content\/programs$/, ''),
  };
}

export function ProgramsCatalog() {
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });

  useEffect(() => {
    let cancelled = false;
    void loadPrograms().then((next) => {
      if (!cancelled) {
        setPhase(next);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const retry = useCallback(() => {
    setPhase({ kind: 'loading' });
    void loadPrograms().then(setPhase);
  }, []);

  if (phase.kind === 'loading') {
    return (
      <p className="text-sm text-zinc-600 dark:text-zinc-400" role="status">
        Cargando programas…
      </p>
    );
  }

  if (phase.kind === 'error') {
    return (
      <div
        className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/30"
        role="alert">
        <p className="font-medium text-red-800 dark:text-red-200">No se pudo cargar el catálogo</p>
        <p className="mt-2 text-sm text-red-700 dark:text-red-300">{phase.message}</p>
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
          Comprueba que la API esté en marcha (`pnpm dev:api`) y que{' '}
          <code className="rounded bg-red-100 px-1 dark:bg-red-900/50">NEXT_PUBLIC_API_URL</code> apunte al
          puerto correcto.
        </p>
        <button
          type="button"
          onClick={retry}
          className="mt-4 rounded-lg bg-red-800 px-4 py-2 text-sm font-medium text-white hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600">
          Reintentar
        </button>
      </div>
    );
  }

  const { programs } = phase;

  if (programs.length === 0) {
    return (
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        No hay programas publicados. Ejecuta <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">pnpm db:seed</code>.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
          <tr>
            <th className="px-4 py-3 font-medium">Orden</th>
            <th className="px-4 py-3 font-medium">Programa</th>
            <th className="px-4 py-3 font-medium">Slug</th>
            <th className="px-4 py-3 font-medium">Descripción</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {programs.map((program) => (
            <tr key={program.slug} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50">
              <td className="px-4 py-3 font-mono text-zinc-500">
                {String(program.journeyOrder).padStart(2, '0')}
              </td>
              <td className="px-4 py-3 font-medium">
                <Link href={`/programs/${encodeURIComponent(program.slug)}`} className="hover:underline">
                  {program.title}
                </Link>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">{program.slug}</td>
              <td className="max-w-md truncate px-4 py-3 text-zinc-600 dark:text-zinc-400" title={program.description ?? ''}>
                {program.description?.trim() || '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}