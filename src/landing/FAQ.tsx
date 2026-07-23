import { useState } from "react";
import { LANDING_CONTENT } from "@/constants/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-white">
      <div className="container-lux">

        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">
            Perguntas frequentes
          </span>

          <h2 className="mt-4 font-display text-3xl md:text-5xl">
            Tudo que você precisa saber
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-cream/40">

          {LANDING_CONTENT.perguntas.map((f, i) => {
            const isOpen = open === i;

            return (
              <div key={f.q}>

                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition hover:bg-white"
                >
                  <span className="font-display text-lg text-navy">
                    {f.q}
                  </span>
                </button>

                <div
                  className={`grid overflow-hidden px-6 text-navy/75 transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] pb-6 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}