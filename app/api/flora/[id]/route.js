import { NextResponse } from "next/server";
import { deleteFlora, getFloraById, updateFlora } from "@/lib/floraRepository";
import { requireAdminApi } from "@/lib/auth";

export const dynamic = "force-dynamic";

const resolveStatus = (message) => {
  if (message.includes("Akses admin")) return 401;
  if (message.includes("Database")) return 503;
  return 400;
};

export async function GET(_request, context) {
  const { id } = await context.params;
  const flora = await getFloraById(id);

  if (!flora) {
    return NextResponse.json({ message: "Data flora tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ data: flora });
}

export async function PUT(request, context) {
  try {
    requireAdminApi();
    const { id } = await context.params;
    const payload = await request.json();
    const flora = await updateFlora(id, payload);
    return NextResponse.json({ data: flora });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Data flora gagal diperbarui." },
      { status: resolveStatus(error.message || "") }
    );
  }
}

export async function DELETE(_request, context) {
  try {
    requireAdminApi();
    const { id } = await context.params;
    await deleteFlora(id);
    return NextResponse.json({ message: "Data flora berhasil dihapus." });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Data flora gagal dihapus." },
      { status: resolveStatus(error.message || "") }
    );
  }
}
