import FloraCatalog from "@/components/FloraCatalog";
import PublicShell from "@/components/PublicShell";
import { listFlora } from "@/lib/floraRepository";

export default async function FloraPage() {
  const flora = await listFlora();

  return (
    <PublicShell>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase text-canopy-700">Data Flora</p>
            <h1 className="mt-2 text-3xl font-black text-canopy-900">Katalog Flora Konservasi</h1>
          </div>
          <FloraCatalog flora={flora} />
        </div>
      </section>
    </PublicShell>
  );
}
