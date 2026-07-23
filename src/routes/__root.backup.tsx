import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>

        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Página não encontrada
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}


function ErrorComponent({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {

  console.error(error);

  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);


  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">

        <h1 className="text-xl font-semibold">
          Ocorreu um erro
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Tente atualizar a página.
        </p>


        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-md bg-primary px-4 py-2 text-sm text-white"
        >
          Tentar novamente
        </button>

      </div>
    </div>
  );
}



export const Route =
  createRootRouteWithContext<{
    queryClient: QueryClient;
  }>()({

    head: () => ({

      meta: [

        {
          charSet: "utf-8",
        },

        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },


        {
          title:
            "Formação para Assessoras de Eventos | Curso Online Completo",
        },


        {
          name: "description",
          content:
            "Aprenda a trabalhar como Assessora de Eventos profissional. Curso online completo com método prático, acesso imediato e suporte.",
        },


        {
          name: "keywords",
          content:
            "assessora de eventos, curso de assessoria de eventos, cerimonial, casamento, eventos",
        },


        {
          name: "author",
          content:
            "Cativa Eventos",
        },


        // WhatsApp / Facebook

        {
          property: "og:title",
          content:
            "Formação para Assessoras de Eventos",
        },


        {
          property: "og:description",
          content:
            "Transforme sua paixão por eventos em uma profissão. Curso online completo para Assessoras de Eventos.",
        },


        {
          property: "og:type",
          content:
            "website",
        },


        {
          property: "og:url",
          content:
            "https://cativaeventos.netlify.app",
        },


        {
          property: "og:image",
          content:
            "https://cativaeventos.netlify.app/assets/foto-hero-i18m4hlQ.jpg",
        },


        {
          property: "og:image:width",
          content:
            "1200",
        },


        {
          property: "og:image:height",
          content:
            "630",
        },


        // Twitter

        {
          name: "twitter:card",
          content:
            "summary_large_image",
        },


        {
          name: "twitter:title",
          content:
            "Formação para Assessoras de Eventos",
        },


        {
          name: "twitter:description",
          content:
            "Curso online completo para quem deseja atuar como Assessora de Eventos.",
        },


      ],


      links: [

        {
          rel: "stylesheet",
          href: appCss,
        },


        {
          rel: "icon",
          href: "/favicon.ico",
          type: "image/x-icon",
        },


        {
          rel: "preconnect",
          href: "https://fonts.googleapis.com",
        },


        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },


        {
          rel: "stylesheet",
          href:
            "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
        },

      ],

    }),


    shellComponent: RootShell,

    component: RootComponent,

    notFoundComponent: NotFoundComponent,

    errorComponent: ErrorComponent,

  });



function RootShell({
  children,
}: {
  children: ReactNode;
}) {

  return (

    <html lang="pt-BR">

      <head>
        <HeadContent />
      </head>


      <body>

        {children}

        <Scripts />

      </body>


    </html>

  );

}



function RootComponent() {

  const {
    queryClient,
  } = Route.useRouteContext();



  return (

    <QueryClientProvider client={queryClient}>

      <Outlet />

    </QueryClientProvider>

  );

}