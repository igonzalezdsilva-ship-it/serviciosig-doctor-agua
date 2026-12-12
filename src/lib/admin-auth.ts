import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "dr_agua_admin_session";

function getConfiguredAdminPassword(): string | null {
  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0) {
    return process.env.ADMIN_PASSWORD.trim();
  }
  // En desarrollo local permite probar el panel sin bloquearse si no existe .env.local
  if (process.env.NODE_ENV !== "production") {
    return "DoctorAgua2026!";
  }
  return null;
}

function getSigningSecret(): string {
  const salt =
    process.env.CERTIFICATE_SECRET_SALT ?? "doctor-agua-servicios-ig-sas-dev-salt-2026";
  const pwd = getConfiguredAdminPassword() ?? "unconfigured";
  return `${salt}::${pwd}`;
}

export function createAdminSessionToken(): string {
  return createHmac("sha256", getSigningSecret())
    .update("doctor-agua-admin-v1")
    .digest("hex");
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getConfiguredAdminPassword();
  if (!expected) return false;

  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const expected = createAdminSessionToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export function isUsingDefaultDevPassword(): boolean {
  return (
    process.env.NODE_ENV !== "production" &&
    (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.trim().length === 0)
  );
}
