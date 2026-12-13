"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";

const initial: ContactState = { status: "idle" };

const field =
  "w-full border border-white/30 bg-transparent px-4 py-3 text-base text-white placeholder:text-night-soft/70 focus:border-yellow focus:outline-none";

type ContactFormProps = {
  /** "analyse" fragt zusätzlich nach der Website-Adresse und markiert die Anfrage als Website-Analyse */
  topic?: "kontakt" | "analyse";
};

export function ContactForm({ topic = "kontakt" }: ContactFormProps) {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="max-w-[40ch] text-xl">
        {state.message ?? "Danke für deine Nachricht."}
      </p>
    );
  }

  return (
    <form action={action} className="grid max-w-[640px] gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="font-mono text-[13px] text-night-soft">Name</span>
          <input name="name" defaultValue={state.values?.name} required autoComplete="name" className={field} />
        </label>
        <label className="grid gap-2">
          <span className="font-mono text-[13px] text-night-soft">E-Mail</span>
          <input name="email" type="email" defaultValue={state.values?.email} required autoComplete="email" className={field} />
        </label>
      </div>
      <input type="hidden" name="topic" value={topic} />
      {topic === "analyse" && (
        <label className="grid gap-2">
          <span className="font-mono text-[13px] text-night-soft">Deine Website</span>
          <input
            name="url"
            type="url"
            required
            placeholder="https://"
            defaultValue={state.values?.url}
            className={field}
          />
        </label>
      )}
      <label className="grid gap-2">
        <span className="font-mono text-[13px] text-night-soft">
          {topic === "analyse" ? "Was soll ich mir anschauen?" : "Nachricht"}
        </span>
        <textarea name="message" defaultValue={state.values?.message} required rows={5} minLength={5} className={field} />
      </label>

      {/* Honeypot gegen Spam, für Menschen unsichtbar */}
      <div aria-hidden="true" className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-sm text-night-soft">
        <input name="privacy" type="checkbox" required className="mt-1 size-4 accent-yellow" />
        <span>
          Ich bin einverstanden, dass meine Angaben zur Beantwortung meiner Anfrage verarbeitet
          werden. Mehr in der{" "}
          <Link href="/datenschutz" className="text-white underline underline-offset-4 hover:text-yellow">
            Datenschutzerklärung
          </Link>
          .
        </span>
      </label>

      {state.status === "error" && (
        <p role="alert" className="text-base text-yellow">
          {state.message}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-[52px] cursor-pointer items-center bg-yellow px-7 text-base font-semibold text-night hover:bg-white disabled:opacity-60"
        >
          {pending ? "Wird gesendet …" : topic === "analyse" ? "Analyse anfragen" : "Nachricht senden"}
        </button>
      </div>
    </form>
  );
}
