import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Card } from "@/components/section";
import { FinalCta } from "@/components/final-cta";
import { site } from "@/lib/site";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: `Serviços de Criação e Desenvolvimento de Sites | ${site.marca}` },
      {
        name: "description",
        content:
          "Serviços de criação e desenvolvimento de sites: site institucional, landing page, site empresarial personalizado, reformulação, SEO técnico e adequação mobile.",
      },
      {
        property: "og:title",
        content: `Serviços de Criação e Desenvolvimento de Sites | ${site.marca}`,
      },
      {
        property: "og:description",
        content:
          "Desenvolvimento de sites profissionais e personalizados para empresas e pequenos negócios.",
      },
      { property: "og:url", content: "https://pixel-craft-pro-73.lovable.app/servicos" },
    ],
    links: [{ rel: "canonical", href: "https://pixel-craft-pro-73.lovable.app/servicos" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "/servicos" },
          ],
        }),
      },
    ],
  }),
  component: Servicos,
});

const blocos = [
  {
    titulo: "Criação de sites profissionais",
    texto:
      "Projeto completo, do planejamento das páginas à publicação. Estrutura de conteúdo, hierarquia de headings, navegação clara e caminhos objetivos até o contato",
    itens: [
      "Definição das páginas e do conteúdo",
      "Layout sob medida, sem template genérico",
      "Versão mobile tratada como prioridade",
      "Publicação no domínio do cliente",
    ],
  },
  {
    titulo: "Sites institucionais e empresariais",
    texto:
      "Um site empresarial apresenta a empresa, os serviços e a forma de contato com sobriedade. É o material que responde às dúvidas antes da primeira conversa",
    itens: [
      "Páginas institucionais organizadas",
      "Apresentação clara de serviços",
      "Área de contato e canais oficiais",
      "Base preparada para blog e novas páginas",
    ],
  },
  {
    titulo: "Landing pages",
    texto:
      "Uma página com foco em uma única mensagem e uma única ação. Útil para campanhas, lançamentos ou para divulgar um serviço específico",
    itens: ["Mensagem única e direta", "Estrutura enxuta e rápida", "Ação principal em destaque"],
  },
  {
    titulo: "Reformulação de sites",
    texto:
      "Revisão de um site existente que ficou desatualizado, lento ou confuso. Avalio estrutura, conteúdo e desempenho antes de propor mudanças",
    itens: [
      "Diagnóstico da estrutura atual",
      "Reorganização de conteúdo",
      "Correções de performance e mobile",
    ],
  },
  {
    titulo: "Estruturação básica de SEO",
    texto:
      "SEO técnico é a base para que o conteúdo seja compreendido pelos buscadores: títulos únicos, descrições, URLs limpas, sitemap, robots e dados estruturados",
    itens: [
      "Title e meta description por página",
      "URLs amigáveis e canonical",
      "Sitemap, robots e JSON-LD",
    ],
  },
  {
    titulo: "Performance e adequação mobile",
    texto:
      "Imagens otimizadas, poucos scripts e layout confortável no celular. A prioridade é velocidade e leitura, não efeito visual",
    itens: ["Imagens em formatos modernos", "Carregamento leve", "Sem overflow horizontal"],
  },
  {
    titulo: "Integração com canais de atendimento",
    texto:
      "Links diretos para WhatsApp, e-mail e redes sociais, sempre acessíveis e sem cobrir o conteúdo da página",
    itens: [
      "Botão de WhatsApp com mensagem inicial",
      "E-mail clicável",
      "Redes sociais quando existirem",
    ],
  },
];

/** Página de serviços: detalhamento de cada serviço e como valor e prazo são definidos. */
function Servicos() {
  return (
    <>
      <Section
        titleAs="h1"
        eyebrow="Serviços"
        title="Criação e desenvolvimento de sites profissionais"
        intro="Cada projeto é dimensionado pelo que o negócio realmente precisa. Não vendo pacotes fixos com funcionalidades que não serão usadas"
      >
        <div className="mt-12 space-y-5">
          {blocos.map((b) => (
            <article key={b.titulo} className="card-surface md:p-8">
              <h2 className="text-2xl text-paper md:text-[28px]">{b.titulo}</h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-mist">{b.texto}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {b.itens.map((i) => (
                  <li key={i} className="flex gap-3 text-[15px] text-silver">
                    <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-signal" />
                    {i}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Valores e prazos" title="Investimento">
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Card title="Como o valor é definido">
            O orçamento é montado sob medida, considerando o número de páginas, o conteúdo
            necessário e as funcionalidades do projeto. Você recebe o valor fechado antes de
            começarmos
          </Card>
          <Card title="Como o prazo é definido">
            O prazo é combinado na proposta e depende do escopo e da agilidade no envio de textos e
            imagens. Datas acordadas são cumpridas à risca
          </Card>
        </div>
        <div className="mt-8">
          <Link to="/contato" className="btn-base btn-primary">
            Solicitar orçamento de site
          </Link>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
