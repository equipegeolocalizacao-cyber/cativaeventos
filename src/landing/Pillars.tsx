import { LANDING_CONTENT } from "@/constants/content";

export default function Pillars() {
  return (
    <section id="pilares" className="section-pad bg-white">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">O Método</span>

          <h2 className="mt-4 font-display text-3xl md:text-5xl">
            Os 5 pilares para construir sua autoridade como assessora
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LANDING_CONTENT.pilares.map(({ icon: Icon, title, desc }, i) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-navy/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[var(--shadow-luxe)]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold transition-colors group-hover:bg-gold group-hover:text-navy">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </div>

              <div className="text-xs font-semibold tracking-[0.3em] text-gold">
                0{i + 1}
              </div>

              <h3 className="mt-2 font-display text-xl">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-navy/70">
                {desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}