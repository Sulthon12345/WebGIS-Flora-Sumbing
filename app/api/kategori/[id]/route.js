import { NextResponse } from "next/server";
import { deleteCategory, updateCategory } from "@/lib/floraRepository";
import { requireAdminApi } from "@/lib/auth";

const resolveStatus = (message) => {
  if (message.includes("Akses admin")) return 401;
  if (message.includes("Database")) return 503;
  return 400;
};

export async function PUT(request, context) {
  try {
    requireAdminApi();
    const { id } = await context.params;
    const payload = await request.json();
    if (!payload.name?.trim()) throw new Error("Nama kategori wajib diisi.");
    const data = await updateCategory(id, payload);
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: resolveStatus(error.message || "") });
  }
}

export async function DELETE(_request, context) {
  try {
    requireAdminApi();
    const { id } = await context.params;
    await deleteCategory(id);
    return NextResponse.json({ message: "Kategori berhasil dihapus." });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: resolveStatus(error.message || "") });
  }
}
