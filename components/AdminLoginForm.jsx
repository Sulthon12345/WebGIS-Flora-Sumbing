"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";

export default function AdminLoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setLoading(false);

    if (!response.ok) {
      const data = await response.json();
      setMessage(data.message || "Login gagal.");
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-slate-700">Email</span>
        <input
          type="email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
          required
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-slate-700">Password</span>
        <input
          type="password"
          value={form.password}
          onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
          className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-canopy-500 focus:ring-2 focus:ring-canopy-100"
          required
        />
      </label>

      {message && <p className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{message}</p>}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-canopy-700 px-4 py-3 text-sm font-bold text-white hover:bg-canopy-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <LogIn size={17} aria-hidden="true" />
        {loading ? "Memproses" : "Login"}
      </button>
    </form>
  );
}
