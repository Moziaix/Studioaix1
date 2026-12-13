import { logout } from "@/app/actions/auth";
import { requireSession } from "@/lib/auth";

// Wird bei jedem Aufruf frisch geprüft, nie statisch ausgeliefert
export const dynamic = "force-dynamic";

export default async function Privat() {
  await requireSession();

  return (
    <section className="container-page pb-32 pt-16">
      <p className="label mb-6">Privat</p>
      <h1 className="text-[clamp(44px,8vw,112px)] font-semibold leading-[0.95] tracking-[-0.03em]">
        Hallo Moritz<span className="text-sun">.</span>
      </h1>
      <p className="mt-10 max-w-[40ch] text-pencil">
        Hier entsteht dein eigener Bereich. Das Design folgt.
      </p>
      <form action={logout} className="mt-12">
        <button type="submit" className="cursor-pointer text-sm underline underline-offset-4">
          Abmelden
        </button>
      </form>
    </section>
  );
}
