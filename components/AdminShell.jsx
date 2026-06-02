"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Database, Gauge, Image, Layers3, LogOut, Plus, ShieldCheck, Sprout } from "lucide-react";
import AdminSidebarBackToMapLink from "@/components/AdminSidebarBackToMapLink";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/admin/flora", label: "Kelola Flora", icon: Database },
  { href: "/admin/flora/tambah", label: "Tambah Flora", icon: Plus },
  { href: "/admin/status", label: "Status", icon: ShieldCheck },
  { href: "/admin/kategori", label: "Kategori", icon: Layers3 },
  { href: "/admin/foto", label: "Foto Flora", icon: Image }
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white px-4 py-5 lg:block">
        <Link href="/admin/dashboard" className="mb-8 flex items-center gap-3 text-canopy-900">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-canopy-900 text-white">
            <Sprout size={21} aria-hidden="true" />
          </span>
          <span>
            <span className="block font-bold">Admin WebGIS</span>
            <span className="block text-xs text-slate-500">Flora Gunung Sumbing</span>
          </span>
        </Link>

        <nav className="space-y-1">
          <AdminSidebarBackToMapLink
            href="/peta"
            label="Lihat Peta Utama"
            variant="map"
          />

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold ${
                  active ? "bg-canopy-700 text-white" : "text-slate-600 hover:bg-canopy-50 hover:text-canopy-700"
                }`}
              >
                <Icon size={18} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={logout}
          className="absolute bottom-5 left-4 right-4 flex items-center justify-center gap-2 rounded-md border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut size={17} aria-hidden="true" />
          Logout
        </button>
      </aside>

      <main className="lg:pl-72">
        <div className="border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-wrap items-center gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md border border-slate-200 px-3 py-2 text-sm">
                {item.label}
              </Link>
            ))}
            <button onClick={logout} className="rounded-md border border-slate-200 px-3 py-2 text-sm">
              Logout
            </button>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
