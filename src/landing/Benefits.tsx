import { LANDING_CONTENT } from "@/constants/content";

export default function Benefits() {
  return (
    <section className="section-pad bg-white">
      <div className="container-lux">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">
            O que você desenvolve
          </span>

          <h2 className="mt-4 font-display text-3xl md:text-5xl">
            Benefícios da formação
          </h2>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LANDING_CONTENT.beneficios.map((b) => (
            <li
              key={b}
              className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-cream/60 px-5 py-4 transition hover:border-gold/50 hover:bg-white"
            >
              <span className="text-navy/85">
                {b}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}