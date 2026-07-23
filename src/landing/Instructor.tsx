import instructor1 from "@/assets/foto-1.jpg";
import instructor2 from "@/assets/foto-2.jpg";
import instructor3 from "@/assets/foto-hero.jpg";

import { LANDING_CONTENT } from "@/constants/content";

export default function Instructor() {
  return (
    <section id="instrutora" className="section-pad bg-cream">
      <div className="container-lux">

        <div className="mx-auto max-w-3xl text-center">

          <span className="eyebrow">
            {LANDING_CONTENT.instrutora.eyebrow}
          </span>

          <h2 className="mt-4 font-display text-3xl md:text-5xl">
            {LANDING_CONTENT.instrutora.title}
          </h2>

        </div>


        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">


          <div className="grid grid-cols-3 gap-4">

            <img
              src={instructor1}
              alt="Instrutora"
              width={800}
              height={1000}
              loading="lazy"
              className="col-span-2 aspect-[4/5] w-full rounded-3xl object-cover"
            />


            <div className="flex flex-col gap-4">

              <img
                src={instructor2}
                alt="Instrutora"
                width={800}
                height={1000}
                loading="lazy"
                className="aspect-square w-full rounded-3xl object-cover"
              />


              <img
                src={instructor3}
                alt="Instrutora"
                width={800}
                height={1000}
                loading="lazy"
                className="aspect-square w-full rounded-3xl object-cover"
              />

            </div>

          </div>



          <div>

            <h3 className="font-display text-2xl md:text-3xl">
              {LANDING_CONTENT.instrutora.nome}
            </h3>


            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-gold">
              {LANDING_CONTENT.instrutora.cargo}
            </p>


            <p className="mt-6 text-navy/75 leading-relaxed">
              {LANDING_CONTENT.instrutora.texto1}
            </p>


            <p className="mt-4 text-navy/75 leading-relaxed">
              {LANDING_CONTENT.instrutora.texto2}
            </p>



            <div className="mt-8 rounded-2xl border border-navy/10 bg-white p-6">


              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                {LANDING_CONTENT.instrutora.certificacoesTitulo}
              </div>



              <ul className="mt-4 space-y-2 text-sm text-navy/80">

                {LANDING_CONTENT.instrutora.lista.map((item) => (

                  <li
                    key={item}
                    className="flex gap-3"
                  >
                    ✔️ {item}
                  </li>

                ))}

              </ul>


            </div>


          </div>


        </div>


      </div>
    </section>
  );
}