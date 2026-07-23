import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/legal/privacidade")({
  component: Privacidade,
});

function Privacidade() {
  return (
    <main className="min-h-screen bg-cream px-6 py-20">
      <div className="container-lux max-w-4xl">
        <h1 className="font-display text-4xl text-navy-deep">
          Política de Privacidade
        </h1>

        <div className="mt-8 space-y-6 text-navy/80 leading-relaxed">
          <p>
            Respeitamos sua privacidade e estamos comprometidos em proteger
            seus dados pessoais.
          </p>

          <p>
            As informações fornecidas durante o cadastro, compra ou contato
            serão utilizadas exclusivamente para fornecer nossos serviços,
            comunicação e suporte.
          </p>

          <p>
            Não vendemos ou compartilhamos seus dados pessoais com terceiros,
            exceto quando necessário para cumprimento de obrigações legais ou
            execução dos serviços contratados.
          </p>

          <p>
            Ao utilizar nossa página, você concorda com os termos desta
            política.
          </p>
        </div>
<a
  href="/"
  className="inline-flex mt-10 btn-outline-navy"
>
  ← Voltar para página inicial
</a>
      </div>
    </main>
  );
}