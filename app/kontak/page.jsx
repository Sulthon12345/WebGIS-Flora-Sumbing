import { Mail, MapPinned, UserRound } from "lucide-react";
import PublicShell from "@/components/PublicShell";

export default function KontakPage() {
  return (
    <PublicShell>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-7">
            <p className="text-sm font-bold uppercase text-canopy-700">Kontak</p>
            <h1 className="mt-2 text-3xl font-black text-canopy-900">Informasi Penelitian</h1>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
              <UserRound className="mb-3 text-canopy-600" size={24} aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-500">Peneliti</p>
              <p className="mt-1 font-bold text-slate-900">Mahasiswa Sistem Informasi</p>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
              <MapPinned className="mb-3 text-ridge-500" size={24} aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-500">Lokasi Kajian</p>
              <p className="mt-1 font-bold text-slate-900">Gunung Sumbing</p>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
              <Mail className="mb-3 text-sun-500" size={24} aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-500">Email</p>
              <p className="mt-1 font-bold text-slate-900">admin@sumbing.local</p>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
