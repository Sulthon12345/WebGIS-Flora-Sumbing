import { mkdir, writeFile } from "fs/promises";
import { randomUUID } from "crypto";
import path from "path";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";

const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);

export async function POST(request) {
  try {
    requireAdminApi();
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      throw new Error("File foto wajib diunggah.");
    }

    const extension = path.extname(file.name || "").toLowerCase();
    if (!allowedExtensions.has(extension)) {
      throw new Error("Format foto harus JPG, PNG, atau WEBP.");
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const fileName = `${randomUUID()}${extension}`;
    const target = path.join(uploadDir, fileName);
    await writeFile(target, buffer);

    return NextResponse.json({ filePath: `/uploads/${fileName}` }, { status: 201 });
  } catch (error) {
    const status = error.message.includes("Akses admin") ? 401 : 400;
    return NextResponse.json({ message: error.message || "Upload gagal." }, { status });
  }
}
