import Link from "next/link";
import PublicShell from "@/components/PublicShell";

export default function NotFound() {
  return (
    <PublicShell>
      <section className="grid min-h-[60vh] place-items-center bg-slate-50 px-4 py-12">
        <div className="max-w-md text-center">
          <p className="text-sm font-bold uppercase text-canopy-700">404</p>
          <h1 className="mt-2 text-3xl font-black text-canopy-900">Data Tidak Ditemukan</h1>
          <p className="mt-3 text-slate-600">Halaman atau data flora yang diminta tidak tersedia.</p>
          <Link href="/" className="mt-5 inline-flex rounded-md bg-canopy-700 px-4 py-2.5 text-sm font-bold text-white">
            Beranda
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
