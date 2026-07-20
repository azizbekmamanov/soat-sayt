// Oddiy admin autentifikatsiya (hidden /admin). Parol .env'да.
// Faza 3-4'da to'liq auth (Better Auth) bilan almashtiriladi.
import { cookies } from "next/headers";
import crypto from "crypto";

const PASSWORD = process.env.ADMIN_PASSWORD || "timezone25";
const SECRET = process.env.ADMIN_SECRET || "tz-dev-secret-change-me";
export const ADMIN_COOKIE = "tz_admin";

export function sessionToken() {
  return crypto.createHmac("sha256", SECRET).update(PASSWORD).digest("hex");
}

export function checkPassword(pw: string) {
  return typeof pw === "string" && pw.length > 0 && pw === PASSWORD;
}

export async function isAdmin() {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === sessionToken();
}
