'use client';

import type { EditorialContentBlock, EditorialDayDetailResponse } from '@camino/contracts';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

import { fetchEditorialDay } from '@/lib/content-api';

const BODY_PREVIEW_LENGTH = 280;

type Phase =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; day: EditorialDayDetailResponse };

export type DayDetailViewProps = {
  programSlug: string;
  ordinal: number;
};

function sortBlocks(blocks: EditorialContentBlock[]): EditorialContentBlock[] {
  return [...blocks].sort((a, b) => a.sortOrder - b.sortOrder);
}

async function loadDay(programSlug: string, ordinal: number): Promise<Phase> {
  const result = await fetchEditorialDay(programSlug, ordinal);
  if (!result.ok) {
    return { kind: 'error', message: result.message };
  }
  return { kind: 'ready', day: result.data };
}

function BlockBodyPreview({ body }: { body: string }) {
  const trimmed = body.trim();
  const [expanded, setExpanded] = useState(false);
  const needsTruncate = trimmed.length > BODY_PREVIEW_LENGTH;
  const visible =
    !needsTruncate || expanded ? trimmed : `${trimmed.slice(0, BODY_PREVIEW_LENGTH).trimEnd()}…`;

  return (
    <div className="mt-2">
      <p className="whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">{visible}</p>
      {needsTruncate ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200">
          {expanded ? 'Ver menos' : 'Ver más'}
        </button>
      ) : null}
    </div>
  );
}

function ErrorPanel({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div
      className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/30"
      role="alert">
      <p className="font-medium text-red-800 dark:text-red-200">No se pudo cargar la jornada</p>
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

export function DayDetailView({ programSlug, ordinal }: DayDetailViewProps) {
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });

  useEffect(() => {
    let cancelled = false;
    void loadDay(programSlug, ordinal).then((next) => {
      if (!cancelled) {
        setPhase(next);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [programSlug, ordinal]);

  const retry = useCallback(() => {
    setPhase({ kind: 'loading' });
    void loadDay(programSlug, ordinal).then(setPhase);
  }, [programSlug, ordinal]);

  const programHref = `/programs/${encodeURIComponent(programSlug)}`;

  if (phase.kind === 'loading') {
    return (
      <p className="text-sm text-zinc-600 dark:text-zinc-400" role="status">
        Cargando jornada…
      </p>
    );
  }

  if (phase.kind === 'error') {
    return (
      <>
        <p className="text-sm text-zinc-500">
          <Link href="/programs" className="hover:underline">
            Programas
          </Link>
          {' · '}
          <Link href={programHref} className="hover:underline">
            {programSlug}
          </Link>
        </p>
        <div className="mt-6">
          <ErrorPanel message={phase.message} onRetry={retry} />
        </div>
      </>
    );
  }

  const { day } = phase;
  const dayLabel = String(day.ordinal).padStart(2, '0');

  return (
    <>
      <p className="text-sm text-zinc-500">
        <Link href="/programs" className="hover:underline">
          Programas
        </Link>
        {' → '}
        <Link href={programHref} className="hover:underline">
          {programSlug}
        </Link>
        {' → '}
        <span className="text-zinc-700 dark:text-zinc-300">Día {dayLabel}</span>
      </p>

      <h1 className="mt-4 text-2xl font-semibold tracking-tight">
        Día {dayLabel}
        {day.title?.trim() ? (
          <span className="font-normal text-zinc-600 dark:text-zinc-400"> — {day.title}</span>
        ) : null}
      </h1>

      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {day.modalities.length} modalidad{day.modalities.length === 1 ? '' : 'es'} · lectura editorial
        (sin edición hasta ISSUE-03)
      </p>

      <div className="mt-8 space-y-4">
        {day.modalities.map((modality) => {
          const blocks = sortBlocks(modality.blocks);
          const modalityLabel = modality.title?.trim() || modality.slug;
          return (
            <details
              key={modality.slug}
              open
              className="group rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
              <summary className="cursor-pointer list-none px-4 py-3 font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-xs uppercase text-zinc-500">{modality.slug}</span>
                <span className="ml-2">{modalityLabel}</span>
                <span className="ml-2 text-sm font-normal text-zinc-500">
                  ({blocks.length} bloque{blocks.length === 1 ? '' : 's'})
                </span>
              </summary>
              <div className="border-t border-zinc-100 px-4 py-4 dark:border-zinc-800">
                {blocks.length === 0 ? (
                  <p className="text-sm text-zinc-500">Sin bloques en esta modalidad.</p>
                ) : (
                  <ul className="space-y-6">
                    {blocks.map((block) => (
                      <li
                        key={block.id}
                        className="border-l-2 border-zinc-200 pl-4 dark:border-zinc-700">
                        <p className="font-mono text-xs text-zinc-500">{block.kind}</p>
                        <p className="mt-1 font-medium">{block.title?.trim() || '—'}</p>
                        {block.body?.trim() ? <BlockBodyPreview body={block.body} /> : null}
                        {block.mediaRefs.length > 0 ? (
                          <ul className="mt-3 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                            {block.mediaRefs.map((ref) => (
                              <li key={`${ref.mediaType}-${ref.relativePath}`}>
                                <span className="font-mono uppercase">{ref.mediaType}</span>:{' '}
                                <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">
                                  {ref.relativePath}
                                </code>
                                {ref.label ? ` (${ref.label})` : ''}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          );
        })}
      </div>

      <p className="mt-8 text-sm">
        <Link href={programHref} className="text-zinc-600 hover:underline dark:text-zinc-400">
          ← Volver a jornadas de {programSlug}
        </Link>
      </p>
    </>
  );
}