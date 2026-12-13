"use server";

import { site } from "@/lib/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** Eingaben zurückgeben, damit bei einem Fehler nichts verloren geht */
  values?: { name: string; email: string; message: string; url: string };
};

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Nimmt das Kontaktformular entgegen und schickt es per Resend an die Kontakt-E-Mail. */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const privacy = formData.get("privacy") === "on";
  const url = String(formData.get("url") ?? "").trim();
  const topic = String(formData.get("topic") ?? "").trim() === "analyse" ? "Website-Analyse" : "Anfrage";
  const honeypot = String(formData.get("website") ?? "");
  const values = { name, email, message, url };

  // Spam-Schutz: unsichtbares Feld, das nur Bots ausfüllen
  if (honeypot) return { status: "success" };

  if (!name || !isEmail(email) || message.length < 5 || !privacy) {
    return { status: "error", values, message: "Bitte füll alle Felder aus und bestätige den Datenschutz." };
  }
  if (name.length > 200 || email.length > 200 || url.length > 500 || message.length > 5000) {
    return { status: "error", values, message: "Deine Nachricht ist zu lang." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY fehlt");
    return { status: "error", values, message: `Das hat leider nicht geklappt. Schreib mir direkt an ${site.email}.` };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Studioaix Website <onboarding@resend.dev>",
      to: [site.email],
      reply_to: email,
      subject: `${topic}: ${name}`,
      text: `Thema: ${topic}\nName: ${name}\nE-Mail: ${email}\n${url ? `Website: ${url}\n` : ""}\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("Resend-Fehler", res.status, await res.text());
    return { status: "error", values, message: `Das hat leider nicht geklappt. Schreib mir direkt an ${site.email}.` };
  }

  return { status: "success", message: "Danke! Deine Nachricht ist angekommen. Ich melde mich bald." };
}
