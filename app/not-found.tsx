import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="container-page py-32">
      <p className="label mb-6">404</p>
      <h1 className="mb-12 text-[clamp(40px,5vw,64px)] font-semibold leading-[1.1] tracking-[-0.02em]">
        Diese Seite gibt es (noch) nicht<span className="text-sun">.</span>
      </h1>
      <Button href="/">Zur Startseite</Button>
    </section>
  );
}
