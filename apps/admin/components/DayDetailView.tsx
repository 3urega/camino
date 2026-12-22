'use client';

import type { EditorialContentBlock, EditorialDayDetailResponse } from '@camino/contracts';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

import {
  fetchEditorialDay,
  patchEditorialContentBlock,
  patchEditorialDay,
} from '@/lib/content-api';

type Phase =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; day: EditorialDayDetailResponse };

type SaveFeedback = { kind: 'success'; message: string } | { kind: 'error'; message: string } | null;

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

function SaveNotice({ feedback }: { feedback: SaveFeedback }) {
  if (!feedback) return null;
  if (feedback.kind === 'success') {
    return (
      <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-400" role="status">
        {feedback.message}
      </p>
    );
  }
  return (
    <p className="mt-2 text-sm text-red-700 dark:text-red-300" role="alert">
      {feedback.message}
    </p>
  );
}

function DayTitleEditor({
  programSlug,
  ordinal,
  initialTitle,
  onSaved,
}: {
  programSlug: string;
  ordinal: number;
  initialTitle: string | null;
  onSaved: () => void;
}) {
  const [title, setTitle] = useState(initialTitle ?? '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<SaveFeedback>(null);

  const save = () => {
    setSaving(true);
    setFeedback(null);
    void patchEditorialDay(programSlug, ordinal, { title: title.trim() || null }).then((result) => {
      setSaving(false);
      if (!result.ok) {
        setFeedback({ kind: 'error', message: result.message });
        return;
      }
      setFeedback({ kind: 'success', message: 'Título de jornada guardado.' });
      onSaved();
    });
  };

  return (
    <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <label htmlFor="day-title" className="text-sm font-medium">
        Título de la jornada
      </label>
      <input
        id="day-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mt-2 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
      />
      <button
        type="button"
        disabled={saving}
        onClick={save}
        className="mt-3 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white">
        {saving ? 'Guardando…' : 'Guardar título'}
      </button>
      <SaveNotice feedback={feedback} />
    </div>
  );
}

function BlockEditor({
  block,
  onSaved,
}: {
  block: EditorialContentBlock;
  onSaved: () => void;
}) {
  const [title, setTitle] = useState(block.title ?? '');
  const [body, setBody] = useState(block.body ?? '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<SaveFeedback>(null);

  const save = () => {
    setSaving(true);
    setFeedback(null);
    void patchEditorialContentBlock(block.id, {
      title: title.trim() || null,
      body: body.trim() || null,
    }).then((result) => {
      setSaving(false);
      if (!result.ok) {
        setFeedback({ kind: 'error', message: result.message });
        return;
      }
      setFeedback({ kind: 'success', message: 'Bloque guardado.' });
      onSaved();
    });
  };

  return (
    <li className="border-l-2 border-zinc-200 pl-4 dark:border-zinc-700">
      <p className="font-mono text-xs text-zinc-500">{block.kind}</p>
      <p className="mt-1 text-xs text-zinc-500">ID: {block.id}</p>
      <label className="mt-3 block text-xs font-medium text-zinc-600 dark:text-zinc-400">Título</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mt-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
      />
      <label className="mt-3 block text-xs font-medium text-zinc-600 dark:text-zinc-400">Cuerpo</label>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={6}
        className="mt-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 font-mono text-sm dark:border-zinc-700 dark:bg-zinc-950"
      />
      <button
        type="button"
        disabled={saving}
        onClick={save}
        className="mt-3 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-600 dark:bg-zinc-800 dark:hover:bg-zinc-700">
        {saving ? 'Guardando…' : 'Guardar bloque'}
      </button>
      <SaveNotice feedback={feedback} />
      {block.mediaRefs.length > 0 ? (
        <ul className="mt-3 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          {block.mediaRefs.map((ref) => (
            <li key={`${ref.mediaType}-${ref.relativePath}`}>
              <span className="font-mono uppercase">{ref.mediaType}</span>:{' '}
              <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">{ref.relativePath}</code>
              {ref.label ? ` (${ref.label})` : ''}
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function DayDetailReady({
  day,
  programSlug,
  ordinal,
  editorRevision,
  onReload,
}: {
  day: EditorialDayDetailResponse;
  programSlug: string;
  ordinal: number;
  editorRevision: number;
  onReload: () => void;
}) {
  const dayLabel = String(day.ordinal).padStart(2, '0');
  const programHref = `/programs/${encodeURIComponent(programSlug)}`;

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

      <h1 className="mt-4 text-2xl font-semibold tracking-tight">Día {dayLabel}</h1>

      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {day.modalities.length} modalidad{day.modalities.length === 1 ? '' : 'es'} · edición acotada
        (título de jornada y bloques)
      </p>

      <DayTitleEditor
        key={`day-title-${editorRevision}`}
        programSlug={programSlug}
        ordinal={ordinal}
        initialTitle={day.title}
        onSaved={onReload}
      />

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
                  <ul className="space-y-8">
                    {blocks.map((block) => (
                      <BlockEditor
                        key={`${block.id}-${editorRevision}`}
                        block={block}
                        onSaved={onReload}
                      />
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

export function DayDetailView({ programSlug, ordinal }: DayDetailViewProps) {
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const [editorRevision, setEditorRevision] = useState(0);

  const reload = useCallback(() => {
    void loadDay(programSlug, ordinal).then((next) => {
      setPhase(next);
      if (next.kind === 'ready') {
        setEditorRevision((r) => r + 1);
      }
    });
  }, [programSlug, ordinal]);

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

  return (
    <DayDetailReady
      day={phase.day}
      programSlug={programSlug}
      ordinal={ordinal}
      editorRevision={editorRevision}
      onReload={reload}
    />
  );
}