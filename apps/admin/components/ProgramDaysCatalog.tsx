'use client';

import type { EditorialDaySummary, EditorialProgramResponse } from '@camino/contracts';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

import { fetchEditorialProgram } from '@/lib/content-api';

type Phase =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; program: EditorialProgramResponse; days: EditorialDaySummary[] };

export type ProgramDaysCatalogProps = {
  programSlug: string;
};

function sortDays(days: EditorialDaySummary[]): EditorialDaySummary[] {
  return [...days].sort((a, b) => a.ordinal - b.ordinal);
}

async function loadProgram(programSlug: string): Promise<Phase> {
  const result = await fetchEditorialProgram(programSlug);
  if (!result.ok) {
    return { kind: 'error', message: result.message };
  }
  return {
    kind: 'ready',
    program: result.data,
    days: sortDays(result.data.days),
  };
}

function ErrorPanel({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div
      className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/30"
      role="alert">
      <p className="font-medium text-red-800 dark:text-red-200">No se pudo cargar el programa</p>
      <p className="mt-2 text-sm text-red-700 dark:text-red-300">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-lg bg-red-800 px-4 py-2 text-sm font-medium text-white hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600">
        Reintentar
      </button>
    </div>
  );
}

export function ProgramDaysCatalog({ programSlug }: ProgramDaysCatalogProps) {
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });

  useEffect(() => {
    let cancelled = false;
    void loadProgram(programSlug).then((next) => {
      if (!cancelled) {
        setPhase(next);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [programSlug]);

  const retry = useCallback(() => {
    setPhase({ kind: 'loading' });
    void loadProgram(programSlug).then(setPhase);
  }, [programSlug]);

  if (phase.kind === 'loading') {
    return (
      <p className="text-sm text-zinc-600 dark:text-zinc-400" role="status">
        Cargando jornadas…
      </p>
    );
  }

  if (phase.kind === 'error') {
    return <ErrorPanel message={phase.message} onRetry={retry} />;
  }

  const { program, days } = phase;

  return (
    <>
      <p className="text-sm text-zinc-500">
        <Link href="/programs" className="hover:underline">
          ← Programas
        </Link>
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">{program.title}</h1>
      <p className="mt-1 font-mono text-sm text-zinc-500">{program.slug}</p>
      {program.description?.trim() ? (
        <p className="mt-3 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">{program.description}</p>
      ) : null}

      <h2 className="mt-8 text-lg font-medium">Jornadas</h2>
      {days.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Este programa no tiene jornadas publicadas.</p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
              <tr>
                <th className="px-4 py-3 font-medium">Día</th>
                <th className="px-4 py-3 font-medium">Título</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {days.map((day) => (
                <tr key={day.ordinal} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50">
                  <td className="px-4 py-3 font-mono text-zinc-500">
                    <Link
                      href={`/programs/${encodeURIComponent(programSlug)}/days/${day.ordinal}`}
                      className="font-medium text-zinc-900 hover:underline dark:text-zinc-100">
                      {String(day.ordinal).padStart(2, '0')}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/programs/${encodeURIComponent(programSlug)}/days/${day.ordinal}`}
                      className="hover:underline">
                      {day.title?.trim() || '—'}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}