"use client";

import { useState } from "react";
import { Edit, Plus, Save, Trash2, X } from "lucide-react";

const emptyForm = { name: "", description: "" };

export default function TaxonomyManager({ initialItems = [], endpoint, title }) {
  const [items, setItems] = useState(initialItems);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const reset = () => {
    setForm(emptyForm);
    setEditing(null);
    setMessage("");
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const url = editing ? `${endpoint}/${editing}` : endpoint;
    const response = await fetch(url, {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage(data.message || "Data gagal disimpan.");
      return;
    }

    if (editing) {
      setItems((current) => current.map((item) => (item.id === editing ? data.data : item)));
    } else {
      setItems((current) => [...current, data.data]);
    }
    reset();
  };

  const edit = (item) => {
    setEditing(item.id);
    setForm({ name: item.name, description: item.description || "" });
  };

  const remove = async (item) => {
    const confirmed = window.confirm(`Hapus ${item.name}?`);
    if (!confirmed) return;

    const response = await fetch(`${endpoint}/${item.id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = await response.json();
      setMessage(data.message || "Data gagal dihapus.");
      return;
    }

    setItems((current) => current.filter((currentItem) => currentItem.id !== item.id));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={submit} className="space-y-4 rounded-md border border-slate-200 bg-white p-5 shadow-soft">
        <div>
          <h2 className="text-lg font-black text-slate-900">{editing ? "Edit Data" : `Tambah ${title}`}</h2>
          <p className="mt-1 text-sm text-slate-500">Data digunakan sebagai pilihan pada form flora.</p>
        </div>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Nama</span>
          <input
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
            required
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-slate-700">Deskripsi</span>
          <textarea
            value={form.description}
            onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
            className="min-h-28 w-full rounded-md border border-slate-200 px-3 py-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
          />
        </label>
        {message && <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{message}</p>}
        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-canopy-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-canopy-900 disabled:opacity-60"
          >
            {editing ? <Save size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
            {loading ? "Menyimpan" : "Simpan"}
          </button>
          {editing && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700"
            >
              <X size={17} aria-hidden="true" />
              Batal
            </button>
          )}
        </div>
      </form>

      <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
          <h2 className="text-lg font-black text-slate-900">Daftar {title}</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
              <div>
                <p className="font-bold text-slate-900">{item.name}</p>
                <p className="mt-1 text-sm text-slate-500">{item.description || "-"}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => edit(item)}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Edit size={16} aria-hidden="true" />
                  Edit
                </button>
                <button
                  onClick={() => remove(item)}
                  className="inline-flex items-center gap-2 rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 size={16} aria-hidden="true" />
                  Hapus
                </button>
              </div>
            </div>
          ))}
          {!items.length && <p className="px-5 py-6 text-sm text-slate-500">Belum ada data.</p>}
        </div>
      </div>
    </div>
  );
}
