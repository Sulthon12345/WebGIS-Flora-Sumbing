import Link from "next/link";
import { Database, Image as ImageIcon, MapPinned, Plus, ShieldCheck } from "lucide-react";
import AdminShell from "@/components/AdminShell";
import StatusBadge from "@/components/StatusBadge";
import { requireAdminPage } from "@/lib/auth";
import { listFlora, listStatuses } from "@/lib/floraRepository";

export default async function DashboardPage() {
  requireAdminPage();
  const [flora, statuses] = await Promise.all([listFlora(), listStatuses()]);
  const withPhoto = flora.filter((item) => item.imageUrl).length;

  return (
    <AdminShell>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase text-canopy-700">Dashboard</p>
          <h1 className="mt-2 text-3xl font-black text-canopy-900">Ringkasan Sistem</h1>
        </div>
        <Link href="/admin/flora/tambah" className="inline-flex items-center gap-2 rounded-md bg-canopy-700 px-4 py-2.5 text-sm font-bold text-white">
          <Plus size={17} aria-hidden="true" />
          Tambah Flora
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
          <MapPinned className="mb-3 text-canopy-600" size={25} aria-hidden="true" />
          <p className="text-3xl font-black text-slate-900">{flora.length}</p>
          <p className="text-sm font-semibold text-slate-500">Total data flora</p>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
          <ShieldCheck className="mb-3 text-emerald-600" size={25} aria-hidden="true" />
          <p className="text-3xl font-black text-slate-900">{statuses.length}</p>
          <p className="text-sm font-semibold text-slate-500">Total status</p>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
          <ImageIcon className="mb-3 text-ridge-500" size={25} aria-hidden="true" />
          <p className="text-3xl font-black text-slate-900">{withPhoto}</p>
          <p className="text-sm font-semibold text-slate-500">Data dengan foto</p>
        </div>
      </div>

      <section className="mt-7 rounded-md border border-slate-200 bg-white p-5 shadow-soft">
        <div className="mb-4 flex items-center gap-3">
          <Database className="text-canopy-600" size={22} aria-hidden="true" />
          <h2 className="text-xl font-black text-slate-900">Data Terbaru</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {flora.slice(0, 5).map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-bold text-slate-900">{item.name}</p>
                <p className="text-sm italic text-slate-500">{item.latinName}</p>
              </div>
              <StatusBadge status={item.conservationStatus} />
            </div>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
