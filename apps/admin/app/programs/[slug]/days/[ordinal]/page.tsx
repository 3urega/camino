import Link from 'next/link';

import { AdminShell } from '@/components/AdminShell';
import { DayDetailView } from '@/components/DayDetailView';

type DayPageProps = {
  params: Promise<{ slug: string; ordinal: string }>;
};

function parseOrdinal(raw: string): number | null {
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) return null;
  return n;
}

export default async function DayPage({ params }: DayPageProps) {
  const { slug, ordinal: ordinalRaw } = await params;
  const ordinal = parseOrdinal(ordinalRaw);

  if (ordinal == null) {
    return (
      <AdminShell>
        <p className="text-sm text-zinc-500">
          <Link href="/programs" className="hover:underline">
            ← Programas
          </Link>
          {' · '}
          <Link href={`/programs/${encodeURIComponent(slug)}`} className="hover:underline">
            {slug}
          </Link>
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Jornada no válida</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          El número de día debe ser un entero mayor que cero. Recibido:{' '}
          <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">{ordinalRaw}</code>
        </p>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <DayDetailView programSlug={slug} ordinal={ordinal} />
    </AdminShell>
  );
}