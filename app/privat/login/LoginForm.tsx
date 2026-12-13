"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/actions/auth";

const field =
  "w-full border border-rule bg-transparent px-4 py-3 text-base text-ink focus:border-ink focus:outline-none";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={action} className="grid gap-6">
      <label className="grid gap-2">
        <span className="font-mono text-[13px] text-pencil">Benutzer</span>
        <input name="user" defaultValue={state.user} required autoComplete="username" autoCapitalize="none" className={field} />
      </label>
      <label className="grid gap-2">
        <span className="font-mono text-[13px] text-pencil">Passwort</span>
        <input name="password" type="password" required autoComplete="current-password" className={field} />
      </label>
      {state.error && (
        <p role="alert" className="marker justify-self-start">
          {state.error}
        </p>
      )}
      <div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-[48px] cursor-pointer items-center bg-ink px-6 text-sm font-medium text-paper hover:bg-pencil disabled:opacity-60"
        >
          {pending ? "Einen Moment …" : "Anmelden"}
        </button>
      </div>
    </form>
  );
}
