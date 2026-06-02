"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

const initialState = {
  name: "",
  latinName: "",
  description: "",
  statusId: "",
  kategoriId: "",
  habitat: "",
  latitude: "",
  longitude: "",
  altitude: "",
  imageUrl: "",
  observationDate: "",
  dataSource: ""
};

const fieldClass =
  "h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100";

export default function FloraForm({ initialFlora, mode = "create", statuses = [], categories = [] }) {
  const [form, setForm] = useState({
    ...initialState,
    ...(initialFlora || {}),
    statusId: initialFlora?.statusId || statuses[0]?.id || "",
    kategoriId: initialFlora?.kategoriId || categories[0]?.id || ""
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const setValue = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    let payload = { ...form };

    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData
      });
      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok) {
        setLoading(false);
        setMessage(uploadData.message || "Foto gagal diunggah.");
        return;
      }

      payload = { ...payload, imageUrl: uploadData.filePath };
    }

    const url = mode === "edit" ? `/api/flora/${initialFlora.id}` : "/api/flora";
    const method = mode === "edit" ? "PUT" : "POST";
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage(data.message || "Data gagal disimpan.");
      return;
    }

    window.location.href = "/admin/flora";
  };

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-soft md:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Nama flora</span>
          <input value={form.name} onChange={(event) => setValue("name", event.target.value)} className={fieldClass} required />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Nama latin</span>
          <input
            value={form.latinName}
            onChange={(event) => setValue("latinName", event.target.value)}
            className={fieldClass}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Status konservasi</span>
          <select
            value={form.statusId}
            onChange={(event) => setValue("statusId", event.target.value)}
            className={fieldClass}
          >
            {statuses.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Kategori</span>
          <select
            value={form.kategoriId}
            onChange={(event) => setValue("kategoriId", event.target.value)}
            className={fieldClass}
            required
          >
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Habitat</span>
          <input value={form.habitat} onChange={(event) => setValue("habitat", event.target.value)} className={fieldClass} required />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Deskripsi</span>
          <textarea
            value={form.description}
            onChange={(event) => setValue("description", event.target.value)}
            className="min-h-32 w-full rounded-md border border-slate-200 px-3 py-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
            required
          />
        </label>
      </div>

      <div className="grid gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-soft md:grid-cols-3">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Latitude</span>
          <input
            type="number"
            step="0.0000001"
            value={form.latitude}
            onChange={(event) => setValue("latitude", event.target.value)}
            className={fieldClass}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Longitude</span>
          <input
            type="number"
            step="0.0000001"
            value={form.longitude}
            onChange={(event) => setValue("longitude", event.target.value)}
            className={fieldClass}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Ketinggian lokasi</span>
          <input
            type="number"
            value={form.altitude || ""}
            onChange={(event) => setValue("altitude", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Upload foto flora</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
            className="block h-11 w-full cursor-pointer rounded-md border border-slate-200 text-sm text-slate-600 file:mr-3 file:h-full file:border-0 file:bg-canopy-700 file:px-3 file:text-sm file:font-bold file:text-white hover:file:bg-canopy-900"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Foto flora URL</span>
          <input value={form.imageUrl || ""} onChange={(event) => setValue("imageUrl", event.target.value)} className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Tanggal pendataan</span>
          <input
            type="date"
            value={form.observationDate || ""}
            onChange={(event) => setValue("observationDate", event.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="block md:col-span-3">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Sumber data</span>
          <input value={form.dataSource || ""} onChange={(event) => setValue("dataSource", event.target.value)} className={fieldClass} />
        </label>
      </div>

      {message && <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{message}</p>}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-md bg-canopy-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-canopy-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={17} aria-hidden="true" />
          {loading ? "Menyimpan" : "Simpan"}
        </button>
        <Link
          href="/admin/flora"
          className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Kembali
        </Link>
      </div>
    </form>
  );
}
