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
  { charSet: "utf-8" },

  {
    name: "viewport",
    content: "width=device-width, initial-scale=1",
  },

  {
    title:
      "Formação para Assessoras de Eventos | Curso Online",
  },

  {
    name: "description",
    content:
      "Aprenda a transformar eventos em uma carreira profissional. Formação completa para assessoras de eventos com método, prática e experiência.",
  },

  {
    name: "author",
    content: "Cativa Eventos",
  },

  // OPEN GRAPH - FACEBOOK / WHATSAPP

  {
    property: "og:title",
    content:
      "Formação para Assessoras de Eventos | Curso Online",
  },

  {
    property: "og:description",
    content:
      "Aprenda a transformar eventos em uma carreira profissional. Formação completa para assessoras de eventos com método, prática e experiência.",
  },

  {
    property: "og:type",
    content: "website",
  },

  {
    property: "og:url",
    content:
      "https://cativaeventos.netlify.app/",
  },

  {
    property: "og:image",
    content:
      "https://cativaeventos.netlify.app/og-image.jpg",
  },

  {
    property: "og:image:width",
    content: "1200",
  },

  {
    property: "og:image:height",
    content: "630",
  },

  {
    property: "og:image:alt",
    content:
      "Formação para Assessoras de Eventos - Cativa Eventos",
  },

  {
    property: "og:site_name",
    content: "Cativa Eventos",
  },


  // TWITTER / X

  {
    name: "twitter:card",
    content:
      "summary_large_image",
  },

  {
    name: "twitter:title",
    content:
      "Formação para Assessoras de Eventos | Curso Online",
  },

  {
    name: "twitter:description",
    content:
      "Formação profissional para mulheres que desejam atuar como assessoras de eventos.",
  },

  {
    name: "twitter:image",
    content:
      "https://cativaeventos.netlify.app/og-image.jpg",
  },


  // FACEBOOK APP (opcional)
  {
    property: "fb:app_id",
    content:
      "COLOQUE_SEU_APP_ID_AQUI",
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