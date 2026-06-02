import { notFound } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import FloraForm from "@/components/FloraForm";
import { requireAdminPage } from "@/lib/auth";
import { getFloraById, listCategories, listStatuses } from "@/lib/floraRepository";

export default async function EditFloraBySitemapPage({ params }) {
  requireAdminPage();
  const { id } = await params;
  const [flora, statuses, categories] = await Promise.all([getFloraById(id), listStatuses(), listCategories()]);

  if (!flora) {
    notFound();
  }

  return (
    <AdminShell>
      <div className="mb-7">
        <p className="text-sm font-bold uppercase text-canopy-700">Edit Data Flora</p>
        <h1 className="mt-2 text-3xl font-black text-canopy-900">{flora.name}</h1>
      </div>
      <FloraForm mode="edit" initialFlora={flora} statuses={statuses} categories={categories} />
    </AdminShell>
  );
}
