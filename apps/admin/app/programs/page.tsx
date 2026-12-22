import { AdminShell } from '@/components/AdminShell';
import { ProgramsCatalog } from '@/components/ProgramsCatalog';

export default function ProgramsPage() {
  return (
    <AdminShell>
      <h1 className="text-2xl font-semibold tracking-tight">Catálogo de programas</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Programas publicados en la API (lectura). Abre un programa para ver jornadas y bloques editoriales.
      </p>
      <div className="mt-8">
        <ProgramsCatalog />
      </div>
    </AdminShell>
  );
}