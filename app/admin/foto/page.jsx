import Link from "next/link";
import NextImage from "next/image";
import { Edit } from "lucide-react";
import AdminShell from "@/components/AdminShell";
import { requireAdminPage } from "@/lib/auth";
import { listFlora } from "@/lib/floraRepository";

export default async function FotoFloraPage() {
  requireAdminPage();
  const flora = await listFlora();

  return (
    <AdminShell>
      <div className="mb-7">
        <p className="text-sm font-bold uppercase text-canopy-700">Kelola Foto Flora</p>
        <h1 className="mt-2 text-3xl font-black text-canopy-900">Galeri Data Flora</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {flora.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft">
            <NextImage
              src={item.imageUrl || "/placeholder-flora.svg"}
              alt={item.name}
              width={720}
              height={360}
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="font-bold text-slate-900">{item.name}</h2>
              <p className="text-sm italic text-slate-500">{item.latinName}</p>
              <Link
                href={`/admin/flora/edit/${item.id}`}
                className="mt-4 inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Edit size={16} aria-hidden="true" />
                Edit Foto
              </Link>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
