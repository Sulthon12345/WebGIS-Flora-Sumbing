import { NextResponse } from "next/server";
import { deleteStatus, updateStatus } from "@/lib/floraRepository";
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
    if (!payload.name?.trim()) throw new Error("Nama status wajib diisi.");
    const data = await updateStatus(id, payload);
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: resolveStatus(error.message || "") });
  }
}

export async function DELETE(_request, context) {
  try {
    requireAdminApi();
    const { id } = await context.params;
    await deleteStatus(id);
    return NextResponse.json({ message: "Status berhasil dihapus." });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: resolveStatus(error.message || "") });
  }
}
