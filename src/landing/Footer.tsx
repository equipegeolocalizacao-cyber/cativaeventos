import {
  Instagram,
  MessageCircle,
  Mail,
} from "lucide-react";

import { LANDING_CONTENT } from "@/constants/content";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-cream/80">

      <div className="container-lux grid gap-12 py-16 md:grid-cols-3">

        <div>

          <div className="font-display text-2xl text-cream">
            Assessoria
            <span className="text-gold">
              .
            </span>
          </div>

          <p className="mt-4 text-sm text-cream/70">
            Formando as próximas grandes assessoras do Brasil
            com excelência e elegância.
          </p>

        </div>


        <div>

          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Contato
          </div>


          <ul className="mt-4 space-y-3 text-sm">


            <li>

              <a
                href={LANDING_CONTENT.contatos.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition"
              >

                <Instagram className="h-4 w-4" />

                {LANDING_CONTENT.contatos.instagramUser}

              </a>

            </li>


            <li>

              <a
                href={LANDING_CONTENT.contatos.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition"
              >

                <MessageCircle className="h-4 w-4" />

                WhatsApp:
                {" "}
                {LANDING_CONTENT.contatos.whatsappDisplay}

              </a>

            </li>


            <li>

              <a
                href={`mailto:${LANDING_CONTENT.contatos.email}`}
                className="flex items-center gap-2 hover:text-gold transition"
              >

                <Mail className="h-4 w-4" />

                {LANDING_CONTENT.contatos.email}

              </a>

            </li>


          </ul>

        </div>



        <div>

          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Institucional
          </div>


          <ul className="mt-4 space-y-3 text-sm">

<li>
  <a href="/legal/privacidade" className="hover:text-gold transition">
    Política de Privacidade
  </a>
</li>

<li>
  <a href="/legal/termos" className="hover:text-gold transition">
    Termos de Uso
  </a>
</li>

          </ul>

        </div>


      </div>


      <div className="border-t border-white/10">

        <div className="container-lux py-6 text-center text-xs text-cream/50">

          © {new Date().getFullYear()}
          {" "}
          {LANDING_CONTENT.contatos.empresaNome}.
          Todos os direitos reservados.

        </div>

      </div>


    </footer>
  );
}