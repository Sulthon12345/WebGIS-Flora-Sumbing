import { Braces, FlaskConical, Route, TestTube2 } from "lucide-react";
import PublicShell from "@/components/PublicShell";

const steps = ["Listen to Customer", "Build Mockup / Prototype", "User Evaluation", "Revisi", "Implementasi Sistem"];
const stack = ["Next.js", "React", "Tailwind CSS", "Leaflet.js", "OpenStreetMap", "MySQL", "Prisma ORM", "Login Admin"];

export default function TentangPage() {
  return (
    <PublicShell>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase text-canopy-700">Tentang Penelitian</p>
            <h1 className="mt-2 text-3xl font-black text-canopy-900">
              Pengembangan Sistem Informasi Geografis Berbasis Web untuk Pemetaan Flora Konservasi
            </h1>
            <p className="mt-4 leading-7 text-slate-600">
              Sistem ini dikembangkan sebagai media dokumentasi dan visualisasi spasial data flora konservasi di kawasan
              Gunung Sumbing. Pengembangan dilakukan menggunakan metode Prototype agar rancangan sistem dapat divalidasi
              secara bertahap berdasarkan kebutuhan pengguna.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <section className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-5 flex items-center gap-3">
                <FlaskConical className="text-canopy-600" size={24} aria-hidden="true" />
                <h2 className="text-xl font-black text-slate-900">Metode Prototype</h2>
              </div>
              <ol className="space-y-3">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-md bg-canopy-700 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="font-semibold text-slate-700">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-5 flex items-center gap-3">
                <Braces className="text-ridge-500" size={24} aria-hidden="true" />
                <h2 className="text-xl font-black text-slate-900">Technology Stack</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {stack.map((item) => (
                  <span key={item} className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-5 flex items-center gap-3">
                <Route className="text-sun-500" size={24} aria-hidden="true" />
                <h2 className="text-xl font-black text-slate-900">Flow Sistem</h2>
              </div>
              <p className="leading-7 text-slate-600">
                Data flora disimpan dalam database MySQL, diakses melalui API Routes Next.js, diproses oleh komponen
                React, kemudian divisualisasikan pada Leaflet.js dengan peta dasar OpenStreetMap.
              </p>
            </section>

            <section className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-5 flex items-center gap-3">
                <TestTube2 className="text-slate-500" size={24} aria-hidden="true" />
                <h2 className="text-xl font-black text-slate-900">Evaluasi Sistem</h2>
              </div>
              <p className="leading-7 text-slate-600">
                Pengujian direncanakan menggunakan Black Box Testing untuk memeriksa fungsi sistem dan System Usability
                Scale untuk menilai penerimaan pengguna terhadap prototype.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
