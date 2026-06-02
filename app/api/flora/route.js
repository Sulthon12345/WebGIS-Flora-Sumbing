import { NextResponse } from "next/server";
import { createFlora, listFlora } from "@/lib/floraRepository";
import { requireAdminApi } from "@/lib/auth";

export const dynamic = "force-dynamic";

const resolveStatus = (message) => {
  if (message.includes("Akses admin")) return 401;
  if (message.includes("Database")) return 503;
  return 400;
};

export async function GET() {
  const flora = await listFlora();
  return NextResponse.json({ data: flora });
}

export async function POST(request) {
  try {
    requireAdminApi();
    const payload = await request.json();
    const flora = await createFlora(payload);
    return NextResponse.json({ data: flora }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Data flora gagal disimpan." },
      { status: resolveStatus(error.message || "") }
    );
  }
}
