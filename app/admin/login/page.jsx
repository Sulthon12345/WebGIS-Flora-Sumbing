import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminLoginForm from "@/components/AdminLoginForm";
import { isAdminSession } from "@/lib/auth";

export default function LoginAdminPage() {
  if (isAdminSession(cookies())) {
    redirect("/admin/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-md rounded-md border border-slate-200 bg-white p-6 shadow-soft">
        <div className="mb-6">
          <p className="text-sm font-bold uppercase text-canopy-700">Admin</p>
          <h1 className="mt-2 text-2xl font-black text-canopy-900">Login Administrator</h1>
          <p className="mt-2 text-sm text-slate-600">Akses pengelolaan data flora konservasi Gunung Sumbing.</p>
        </div>
        <AdminLoginForm />
        <p className="mt-4 rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-500">
          Default prototype: admin@sumbing.local / admin12345
        </p>
      </section>
    </main>
  );
}
