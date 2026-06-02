import Link from "next/link";
import { Edit, Plus } from "lucide-react";
import AdminShell from "@/components/AdminShell";
import DeleteFloraButton from "@/components/DeleteFloraButton";
import StatusBadge from "@/components/StatusBadge";
import { requireAdminPage } from "@/lib/auth";
import { listFlora } from "@/lib/floraRepository";

export default async function KelolaFloraPage() {
  requireAdminPage();
  const flora = await listFlora();

  return (
    <AdminShell>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase text-canopy-700">Kelola Data Flora</p>
          <h1 className="mt-2 text-3xl font-black text-canopy-900">Data Flora</h1>
        </div>
        <Link href="/admin/flora/tambah" className="inline-flex items-center gap-2 rounded-md bg-canopy-700 px-4 py-2.5 text-sm font-bold text-white">
          <Plus size={17} aria-hidden="true" />
          Tambah
        </Link>
      </div>

      {!process.env.DATABASE_URL && (
        <div className="mb-5 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          Database belum dikonfigurasi. Data yang tampil adalah data contoh; aksi simpan membutuhkan MySQL dan Prisma.
        </div>
      )}

      <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Nama Flora</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Koordinat</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {flora.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-4">
                    <p className="font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs italic text-slate-500">{item.latinName}</p>
                  </td>
                  <td className="px-4 py-4 text-slate-700">{item.category}</td>
                  <td className="px-4 py-4">
                    <StatusBadge status={item.conservationStatus} />
                  </td>
                  <td className="px-4 py-4 text-slate-600">
                    {Number(item.latitude).toFixed(5)}, {Number(item.longitude).toFixed(5)}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/admin/flora/edit/${item.id}`}
                        className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Edit size={16} aria-hidden="true" />
                        Edit
                      </Link>
                      <DeleteFloraButton id={item.id} name={item.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
