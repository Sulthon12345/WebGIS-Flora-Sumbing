"use client";

import dynamic from "next/dynamic";

const FloraMapClient = dynamic(() => import("@/components/FloraMapClient"), {
  ssr: false,
  loading: () => <div className="map-shell grid place-items-center bg-slate-100 text-sm font-semibold text-slate-500">Memuat peta</div>
});

export default function FloraMap(props) {
  return <FloraMapClient {...props} />;
}
