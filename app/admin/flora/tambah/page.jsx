import AdminShell from "@/components/AdminShell";
import FloraForm from "@/components/FloraForm";
import { requireAdminPage } from "@/lib/auth";
import { listCategories, listStatuses } from "@/lib/floraRepository";

export default async function TambahFloraPage() {
  requireAdminPage();
  const [statuses, categories] = await Promise.all([listStatuses(), listCategories()]);

  return (
    <AdminShell>
      <div className="mb-7">
        <p className="text-sm font-bold uppercase text-canopy-700">Tambah Data Flora</p>
        <h1 className="mt-2 text-3xl font-black text-canopy-900">Form Flora Baru</h1>
      </div>
      <FloraForm statuses={statuses} categories={categories} />
    </AdminShell>
  );
}
