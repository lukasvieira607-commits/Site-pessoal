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
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsappFab } from "@/components/whatsapp-fab";
import { site, whatsappLink } from "@/lib/site";

/** Página exibida quando a rota não existe, com caminhos de volta ao site. */
function NotFoundComponent() {
  return (
    <div className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-24">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div className="max-w-xl text-center">
        <p className="font-mono text-7xl font-medium text-gradient md:text-8xl">404</p>
        <h1 className="mt-6 text-[34px] leading-[1.1] text-paper md:text-[52px]">
          Essa página saiu do mapa
        </h1>
        <p className="mt-4 text-base leading-relaxed text-mist">
          Mas podemos levar você de volta ao lugar certo
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-base btn-primary">
            Voltar para o início
          </Link>
          <a href={whatsappLink()} rel="noopener" className="btn-base btn-quiet">
            Falar comigo
          </a>
        </div>
      </div>
    </div>
  );
}

/** Tela de erro inesperado, com opção de tentar de novo ou voltar ao início. */
function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <p className="eyebrow">Erro inesperado</p>
        <h1 className="mt-5 text-3xl text-paper">Esta página não carregou</h1>
        <p className="mt-3 text-base leading-relaxed text-mist">
          Algo deu errado do nosso lado. Tente atualizar a página ou volte para o início
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-base btn-primary"
          >
            Tentar novamente
          </button>
          <a href="/" className="btn-base btn-quiet">
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `Criação de Sites Profissionais | ${site.marca}` },
      { name: "description", content: site.descricao },
      { name: "author", content: site.nome },
      { name: "theme-color", content: "#0b0d17" },
      { name: "color-scheme", content: "dark" },
      { property: "og:site_name", content: site.marca },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: site.marca,
          description: site.descricao,
          founder: { "@type": "Person", name: site.nome, jobTitle: site.atuacao },
          email: `mailto:${site.email}`,
          telephone: `+${site.whatsappNumero}`,
          areaServed: { "@type": "Country", name: "Brasil" },
          serviceType: site.atuacao,
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

/** Estrutura HTML base (idioma, head e scripts) que envolve todas as páginas. */
function RootShell({ children }: { children: ReactNode }) {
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

/** Layout comum: link de pular conteúdo, cabeçalho, conteúdo da rota, rodapé e botão do WhatsApp. */
function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsappFab />
    </QueryClientProvider>
  );
}
