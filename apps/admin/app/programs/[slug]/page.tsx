import { AdminShell } from '@/components/AdminShell';
import { ProgramDaysCatalog } from '@/components/ProgramDaysCatalog';

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;

  return (
    <AdminShell>
      <ProgramDaysCatalog programSlug={slug} />
    </AdminShell>
  );
}