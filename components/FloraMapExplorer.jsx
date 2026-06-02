"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import FloraMap from "@/components/FloraMap";
import StatusBadge from "@/components/StatusBadge";

export default function FloraMapExplorer({ flora = [] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Semua");
  const [category, setCategory] = useState("Semua");

  const statuses = useMemo(() => ["Semua", ...new Set(flora.map((item) => item.conservationStatus))], [flora]);
  const categories = useMemo(() => ["Semua", ...new Set(flora.map((item) => item.category))], [flora]);

  const filtered = useMemo(() => {
    const keyword = query.toLowerCase().trim();
    return flora.filter((item) => {
      const matchesKeyword =
        !keyword ||
        [item.name, item.latinName, item.habitat].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(keyword)
        );
      const matchesStatus = status === "Semua" || item.conservationStatus === status;
      const matchesCategory = category === "Semua" || item.category === category;
      return matchesKeyword && matchesStatus && matchesCategory;
    });
  }, [category, flora, query, status]);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-soft lg:grid-cols-[220px_220px_1fr]">
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-11 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-11 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
        >
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari flora"
            className="h-11 w-full rounded-md border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
          />
        </label>
      </div>

      <FloraMap flora={filtered} />

      <div className="grid gap-3 md:grid-cols-3">
        {filtered.slice(0, 6).map((item) => (
          <div key={item.id} className="rounded-md border border-slate-200 bg-white p-4 shadow-soft">
            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-bold text-slate-900">{item.name}</h2>
                <p className="text-xs italic text-slate-500">{item.latinName}</p>
              </div>
              <StatusBadge status={item.conservationStatus} />
            </div>
            <p className="text-sm text-slate-600">
              {Number(item.latitude).toFixed(5)}, {Number(item.longitude).toFixed(5)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
