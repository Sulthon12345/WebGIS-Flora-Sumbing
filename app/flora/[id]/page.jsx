import Link from "next/link";
import NextImage from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPinned, Mountain, NotebookText } from "lucide-react";
import FloraMap from "@/components/FloraMap";
import PublicShell from "@/components/PublicShell";
import StatusBadge from "@/components/StatusBadge";
import { getFloraById } from "@/lib/floraRepository";

export default async function FloraDetailPage({ params }) {
  const { id } = await params;
  const flora = await getFloraById(id);

  if (!flora) {
    notFound();
  }

  return (
    <PublicShell>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link href="/flora" className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-canopy-700 hover:text-canopy-900">
            <ArrowLeft size={17} aria-hidden="true" />
            Kembali
          </Link>

          <div className="grid gap-7 lg:grid-cols-[420px_1fr]">
            <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft">
              <NextImage
                src={flora.imageUrl || "/placeholder-flora.svg"}
                alt={flora.name}
                width={900}
                height={520}
                className="h-80 w-full object-cover"
              />
              <div className="space-y-4 p-5">
                <div>
                  <h1 className="text-3xl font-black text-canopy-900">{flora.name}</h1>
                  <p className="mt-1 text-lg italic text-slate-500">{flora.latinName}</p>
                </div>
                <StatusBadge status={flora.conservationStatus} />
                <p className="leading-7 text-slate-700">{flora.description}</p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
                  <MapPinned className="mb-3 text-canopy-600" size={24} aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-500">Koordinat</p>
                  <p className="mt-1 font-bold text-slate-900">
                    {Number(flora.latitude).toFixed(7)}, {Number(flora.longitude).toFixed(7)}
                  </p>
                </div>
                <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
                  <Mountain className="mb-3 text-ridge-500" size={24} aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-500">Ketinggian Lokasi</p>
                  <p className="mt-1 font-bold text-slate-900">{flora.altitude ? `${flora.altitude} mdpl` : "-"}</p>
                </div>
                <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
                  <NotebookText className="mb-3 text-sun-500" size={24} aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-500">Habitat</p>
                  <p className="mt-1 font-bold text-slate-900">{flora.habitat}</p>
                </div>
                <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
                  <CalendarDays className="mb-3 text-slate-500" size={24} aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-500">Tanggal Pendataan</p>
                  <p className="mt-1 font-bold text-slate-900">{flora.observationDate || "-"}</p>
                </div>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
                <dl className="grid gap-4 md:grid-cols-2">
                  <div>
                    <dt className="text-sm font-semibold text-slate-500">Kategori</dt>
                    <dd className="mt-1 font-bold text-slate-900">{flora.category}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-slate-500">Sumber Data</dt>
                    <dd className="mt-1 font-bold text-slate-900">{flora.dataSource || "-"}</dd>
                  </div>
                </dl>
              </div>

              <FloraMap flora={[flora]} compact />
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
