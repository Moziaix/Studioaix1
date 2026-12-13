import { redirect } from "next/navigation";
import { hasSession } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function Login() {
  if (await hasSession()) redirect("/privat");

  return (
    <section className="container-page pb-32 pt-16">
      <h1 className="text-[clamp(44px,8vw,112px)] font-semibold leading-[0.95] tracking-[-0.03em]">
        Anmelden<span className="text-sun">.</span>
      </h1>
      <div className="mt-12 max-w-[420px]">
        <LoginForm />
      </div>
    </section>
  );
}
