import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/legal/termos")({
  component: Termos,
});

function Termos() {
  return (
    <main className="min-h-screen bg-cream px-6 py-20">
      <div className="container-lux max-w-4xl">
        <h1 className="font-display text-4xl text-navy-deep">
          Termos de Uso
        </h1>

        <div className="mt-8 space-y-6 text-navy/80 leading-relaxed">
          <p>
            O acesso aos conteúdos e serviços oferecidos está condicionado à
            aceitação destes termos.
          </p>

          <p>
            O usuário compromete-se a utilizar os materiais disponibilizados
            exclusivamente para fins pessoais e profissionais autorizados.
          </p>

          <p>
            É proibida a reprodução, distribuição ou comercialização dos
            conteúdos sem autorização prévia.
          </p>

          <p>
            Reservamo-nos o direito de atualizar estes termos sempre que
            necessário.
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