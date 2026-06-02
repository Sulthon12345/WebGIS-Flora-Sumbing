import Link from "next/link";
import { Leaf, UserRoundCog } from "lucide-react";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/peta", label: "Peta Flora" },
  { href: "/flora", label: "Data Flora" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" }
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-canopy-900">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-canopy-900 text-white">
            <Leaf size={21} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold sm:text-base">WebGIS Flora Sumbing</span>
            <span className="block text-xs text-slate-500">Konservasi Gunung Sumbing</span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-1 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 hover:bg-canopy-50 hover:text-canopy-700">
              {item.label}
            </Link>
          ))}
          <Link
            href="/admin/login"
            className="ml-1 inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-slate-700 hover:border-canopy-300 hover:bg-canopy-50"
            title="Admin"
          >
            <UserRoundCog size={16} aria-hidden="true" />
            <span>Admin</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
