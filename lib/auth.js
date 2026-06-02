import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "flora_admin_session";

export const getAdminCredentials = () => ({
  email: process.env.ADMIN_EMAIL || "admin@sumbing.local",
  password: process.env.ADMIN_PASSWORD || "admin12345",
  secret: process.env.ADMIN_SESSION_SECRET || "dev-session-secret"
});

export const createSessionValue = (email) => {
  const { secret } = getAdminCredentials();
  return Buffer.from(`${email}:${secret}`).toString("base64url");
};

export const isAdminSession = (cookieStore) => {
  const { email } = getAdminCredentials();
  const expected = createSessionValue(email);
  return cookieStore.get(SESSION_COOKIE)?.value === expected;
};

export const requireAdminPage = () => {
  if (!isAdminSession(cookies())) {
    redirect("/admin/login");
  }
};

export const requireAdminApi = () => {
  if (!isAdminSession(cookies())) {
    throw new Error("Akses admin diperlukan.");
  }
};
