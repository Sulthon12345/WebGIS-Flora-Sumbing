import { NextResponse } from "next/server";
import { createSessionValue, getAdminCredentials, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request) {
  const payload = await request.json();
  const credentials = getAdminCredentials();

  if (payload.email !== credentials.email || payload.password !== credentials.password) {
    return NextResponse.json({ message: "Email atau password tidak sesuai." }, { status: 401 });
  }

  const response = NextResponse.json({ message: "Login berhasil." });
  response.cookies.set(SESSION_COOKIE, createSessionValue(credentials.email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });

  return response;
}
