import AdminShell from "@/components/AdminShell";
import TaxonomyManager from "@/components/TaxonomyManager";
import { requireAdminPage } from "@/lib/auth";
import { listStatuses } from "@/lib/floraRepository";

export default async function AdminStatusPage() {
  requireAdminPage();
  const statuses = await listStatuses();

  return (
    <AdminShell>
      <div className="mb-7">
        <p className="text-sm font-bold uppercase text-canopy-700">Kelola Status Konservasi</p>
        <h1 className="mt-2 text-3xl font-black text-canopy-900">Status Konservasi</h1>
      </div>
      {!process.env.DATABASE_URL && (
        <div className="mb-5 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
          Database belum dikonfigurasi. Aksi tambah, edit, dan hapus membutuhkan MySQL dan Prisma.
        </div>
      )}
      <TaxonomyManager initialItems={statuses} endpoint="/api/status" title="Status Konservasi" />
    </AdminShell>
  );
}
