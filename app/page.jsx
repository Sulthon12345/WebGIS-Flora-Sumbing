import Link from "next/link";
import { Database, Layers3, MapPinned, ShieldCheck } from "lucide-react";
import FloraMap from "@/components/FloraMap";
import PublicShell from "@/components/PublicShell";
import StatusBadge from "@/components/StatusBadge";
import { listFlora } from "@/lib/floraRepository";

export default async function HomePage() {
  const flora = await listFlora();
  const protectedCount = flora.filter((item) => item.conservationStatus === "Dilindungi").length;
  const categories = new Set(flora.map((item) => item.category)).size;

  return (
    <PublicShell>
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[360px_1fr] lg:px-8">
          <div className="space-y-5">
            <div className="space-y-3">
              <p className="inline-flex rounded-full border border-canopy-200 bg-canopy-50 px-3 py-1 text-xs font-bold uppercase text-canopy-700">
                WebGIS Konservasi
              </p>
              <h1 className="text-3xl font-black leading-tight text-canopy-900 sm:text-4xl">
                Pemetaan Flora Konservasi Gunung Sumbing
              </h1>
              <p className="text-sm leading-6 text-slate-600">
                Sistem menampilkan data flora konservasi dalam marker geografis berbasis koordinat, dilengkapi katalog
                data dan halaman administrasi untuk pembaruan informasi.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex items-center gap-3">
                  <MapPinned className="text-canopy-600" size={22} aria-hidden="true" />
                  <div>
                    <p className="text-2xl font-black text-slate-900">{flora.length}</p>
                    <p className="text-xs font-semibold text-slate-500">Titik flora</p>
                  </div>
                </div>
              </div>
              <div className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-emerald-600" size={22} aria-hidden="true" />
                  <div>
                    <p className="text-2xl font-black text-slate-900">{protectedCount}</p>
                    <p className="text-xs font-semibold text-slate-500">Data dilindungi</p>
                  </div>
                </div>
              </div>
              <div className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex items-center gap-3">
                  <Layers3 className="text-ridge-500" size={22} aria-hidden="true" />
                  <div>
                    <p className="text-2xl font-black text-slate-900">{categories}</p>
                    <p className="text-xs font-semibold text-slate-500">Kategori flora</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/peta" className="rounded-md bg-canopy-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-canopy-900">
                Peta Flora
              </Link>
              <Link
                href="/flora"
                className="rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100"
              >
                Data Flora
              </Link>
            </div>
          </div>

          <FloraMap flora={flora} />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-canopy-900">Ringkasan Data Flora</h2>
              <p className="mt-1 text-sm text-slate-600">Data awal untuk kebutuhan prototype dan validasi sistem.</p>
            </div>
            <Link href="/flora" className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700">
              <Database size={17} aria-hidden="true" />
              Katalog
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {flora.slice(0, 3).map((item) => (
              <article key={item.id} className="rounded-md border border-slate-200 bg-slate-50 p-5">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900">{item.name}</h3>
                    <p className="text-sm italic text-slate-500">{item.latinName}</p>
                  </div>
                  <StatusBadge status={item.conservationStatus} />
                </div>
                <p className="line-clamp-3 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
