import { Database, FlaskConical, MapPinned } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-8 text-sm text-slate-600 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="flex gap-3">
          <MapPinned className="mt-0.5 text-canopy-600" size={20} aria-hidden="true" />
          <p>WebGIS pemetaan flora konservasi di kawasan Gunung Sumbing.</p>
        </div>
        <div className="flex gap-3">
          <Database className="mt-0.5 text-ridge-500" size={20} aria-hidden="true" />
          <p>Data dikelola melalui MySQL dan Prisma ORM.</p>
        </div>
        <div className="flex gap-3">
          <FlaskConical className="mt-0.5 text-sun-500" size={20} aria-hidden="true" />
          <p>Pengembangan menggunakan metode Prototype dengan evaluasi bertahap.</p>
        </div>
      </div>
    </footer>
  );
}
