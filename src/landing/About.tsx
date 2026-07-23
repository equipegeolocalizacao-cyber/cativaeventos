import { LANDING_CONTENT } from "@/constants/content";

export default function About() {
  return (
    <section
      id="empresa"
      className="relative section-pad bg-navy text-cream overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-gold/10 to-transparent" />

      <div className="container-lux relative grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">
            {LANDING_CONTENT.sobre.eyebrow}
          </span>

          <h2 className="mt-4 font-display text-3xl md:text-5xl text-cream">
            {LANDING_CONTENT.contatos.empresaNome}
          </h2>

          <p className="mt-6 text-cream/80 leading-relaxed">
            {LANDING_CONTENT.sobre.desc1}
          </p>

          <p className="mt-4 text-cream/70">
            {LANDING_CONTENT.sobre.desc2}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {LANDING_CONTENT.sobre.stats.map((s) => (
            <div
              key={s.l}
              className="rounded-3xl border border-gold/30 bg-white/5 p-6 text-center backdrop-blur"
            >
              <div className="font-display text-3xl md:text-4xl text-gold">
                {s.n}
              </div>

              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-cream/70">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}