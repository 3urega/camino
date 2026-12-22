import Link from 'next/link';

import { AdminShell } from '@/components/AdminShell';

type ProgramStubPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProgramStubPage({ params }: ProgramStubPageProps) {
  const { slug } = await params;

  return (
    <AdminShell>
      <p className="text-sm text-zinc-500">
        <Link href="/programs" className="hover:underline">
          ← Programas
        </Link>
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">{slug}</h1>
      <div className="mt-6 rounded-xl border border-dashed border-zinc-300 bg-white p-8 dark:border-zinc-700 dark:bg-zinc-900">
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Jornadas del programa</p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          El listado de días y el detalle editorial (modalidades y bloques) llegarán en{' '}
          <strong>BATCH-26-ISSUE-02</strong>.
        </p>
      </div>
    </AdminShell>
  );
}