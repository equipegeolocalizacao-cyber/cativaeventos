import { LANDING_CONTENT } from "@/constants/content";

export default function HowItWorks() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">
            Simples e Seguro
          </span>

          <h2 className="mt-4 font-display text-3xl md:text-5xl">
            Como funciona
          </h2>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-4">
          {LANDING_CONTENT.passos.map((s) => (
            <li
              key={s.n}
              className="relative rounded-3xl border border-navy/10 bg-white p-7 shadow-[var(--shadow-soft)]"
            >
              <div className="font-display text-4xl text-gold">
                {s.n}
              </div>

              <h3 className="mt-3 font-display text-lg">
                {s.title}
              </h3>

              <p className="mt-2 text-sm text-navy/70">
                {s.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}