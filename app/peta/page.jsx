import FloraMapExplorer from "@/components/FloraMapExplorer";
import PublicShell from "@/components/PublicShell";
import { listFlora } from "@/lib/floraRepository";

export default async function PetaPage() {
  const flora = await listFlora();

  return (
    <PublicShell>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase text-canopy-700">Peta Flora</p>
              <h1 className="mt-2 text-3xl font-black text-canopy-900">Persebaran Flora Konservasi</h1>
            </div>
            <div className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-soft">
              {flora.length} marker tersedia
            </div>
          </div>

          <FloraMapExplorer flora={flora} />
        </div>
      </section>
    </PublicShell>
  );
}
