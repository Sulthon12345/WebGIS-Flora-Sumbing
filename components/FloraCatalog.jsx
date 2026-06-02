"use client";

import { useMemo, useState } from "react";
import NextImage from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";

export default function FloraCatalog({ flora = [] }) {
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
        [item.name, item.latinName, item.habitat, item.category].some((value) =>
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
    <div className="space-y-6">
      <div className="grid gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-soft lg:grid-cols-[1fr_220px_220px]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama, habitat, atau kategori"
            className="h-11 w-full rounded-md border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
          />
        </label>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-11 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
        >
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-11 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft">
            <NextImage
              src={item.imageUrl || "/placeholder-flora.svg"}
              alt={item.name}
              width={720}
              height={360}
              className="h-44 w-full object-cover"
            />
            <div className="space-y-4 p-5">
              <div className="space-y-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-lg font-bold text-canopy-900">{item.name}</h2>
                  <StatusBadge status={item.conservationStatus} />
                </div>
                <p className="text-sm italic text-slate-500">{item.latinName}</p>
              </div>
              <p className="line-clamp-3 text-sm leading-6 text-slate-600">{item.description}</p>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="font-semibold text-slate-500">Kategori</dt>
                  <dd className="text-slate-800">{item.category}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-500">Elevasi</dt>
                  <dd className="text-slate-800">{item.altitude ? `${item.altitude} mdpl` : "-"}</dd>
                </div>
              </dl>
              <Link
                href={`/flora/${item.id}`}
                className="inline-flex rounded-md bg-canopy-700 px-4 py-2 text-sm font-semibold text-white hover:bg-canopy-900"
              >
                Detail Flora
              </Link>
            </div>
          </article>
        ))}
      </div>

      {!filtered.length && (
        <div className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
          Data flora tidak ditemukan.
        </div>
      )}
    </div>
  );
}
