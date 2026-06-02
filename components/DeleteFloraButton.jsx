"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

export default function DeleteFloraButton({ id, name }) {
  const [loading, setLoading] = useState(false);

  const remove = async () => {
    const confirmed = window.confirm(`Hapus data ${name}?`);
    if (!confirmed) return;

    setLoading(true);
    const response = await fetch(`/api/flora/${id}`, { method: "DELETE" });
    setLoading(false);

    if (!response.ok) {
      const data = await response.json();
      window.alert(data.message || "Data gagal dihapus.");
      return;
    }

    window.location.reload();
  };

  return (
    <button
      onClick={remove}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Trash2 size={16} aria-hidden="true" />
      {loading ? "Menghapus" : "Hapus"}
    </button>
  );
}
