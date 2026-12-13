"use server";

import { redirect } from "next/navigation";
import { checkCredentials, createSession, destroySession, isConfigured } from "@/lib/auth";

export type LoginState = { error?: string; user?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isConfigured()) {
    return { error: "Der Login ist noch nicht eingerichtet." };
  }
  const user = String(formData.get("user") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!checkCredentials(user, password)) {
    // kleine Bremse gegen automatisches Durchprobieren
    await new Promise((r) => setTimeout(r, 1000));
    return { error: "Benutzer oder Passwort stimmt nicht.", user };
  }

  await createSession();
  redirect("/privat");
}

export async function logout() {
  await destroySession();
  redirect("/");
}
