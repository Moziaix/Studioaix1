// Login für den privaten Bereich (/privat). Nur auf dem Server verwenden.
// Zugangsdaten kommen aus Umgebungsvariablen (in Vercel setzen, nie in den Code):
//   PRIVATE_USER      Benutzername
//   PRIVATE_PASSWORD  Passwort
//   PRIVATE_SECRET    langer Zufallswert zum Signieren des Login-Cookies
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "aix_session";
const SESSION_DAYS = 14;

function config() {
  const user = process.env.PRIVATE_USER;
  const password = process.env.PRIVATE_PASSWORD;
  const secret = process.env.PRIVATE_SECRET;
  if (!user || !password || !secret || secret.length < 32) return null;
  return { user, password, secret };
}

export function isConfigured() {
  return config() !== null;
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function checkCredentials(user: string, password: string) {
  const c = config();
  if (!c) return false;
  // Beide Vergleiche immer ausführen, damit die Antwortzeit nichts verrät
  const userOk = safeEqual(user, c.user);
  const passOk = safeEqual(password, c.password);
  return userOk && passOk;
}

export async function createSession() {
  const c = config();
  if (!c) return;
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const payload = `${c.user}.${expires}`;
  const store = await cookies();
  store.set(SESSION_COOKIE, `${expires}.${sign(payload, c.secret)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expires),
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function hasSession() {
  const c = config();
  if (!c) return false;
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!value) return false;
  const [expires, signature] = value.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  return safeEqual(signature, sign(`${c.user}.${expires}`, c.secret));
}

/** In geschützten Seiten aufrufen: ohne gültigen Login geht es zur Anmeldung. */
export async function requireSession() {
  if (!(await hasSession())) redirect("/privat/login");
}
