import { NextResponse } from "next/server";
import { createCategory, listCategories } from "@/lib/floraRepository";
import { requireAdminApi } from "@/lib/auth";

const resolveStatus = (message) => {
  if (message.includes("Akses admin")) return 401;
  if (message.includes("Database")) return 503;
  return 400;
};

export async function GET() {
  const data = await listCategories();
  return NextResponse.json({ data });
}

export async function POST(request) {
  try {
    requireAdminApi();
    const payload = await request.json();
    if (!payload.name?.trim()) throw new Error("Nama kategori wajib diisi.");
    const data = await createCategory(payload);
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: resolveStatus(error.message || "") });
  }
}
