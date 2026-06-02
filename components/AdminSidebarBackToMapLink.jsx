"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Home } from "lucide-react";

export default function AdminSidebarBackToMapLink({
  href = "/peta",
  label = "Lihat Peta Utama",
  variant = "map"
}) {
  const pathname = usePathname();
  const active = pathname === href;

  const Icon = variant === "home" ? Home : ArrowLeft;

  return (
    <Link
      href={href}
      className={
        `mb-2 flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ` +
        (active
          ? "bg-canopy-700 text-white"
          : "text-canopy-900 hover:bg-canopy-50 hover:text-canopy-800")
      }
    >
      <span
        className={
          `grid h-9 w-9 place-items-center rounded-md ` +
          (active ? "bg-white/10 text-white" : "bg-canopy-100 text-canopy-900")
        }
      >
        <Icon size={18} aria-hidden="true" />
      </span>
      {label}
    </Link>
  );
}

