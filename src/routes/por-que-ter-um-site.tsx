import { createFileRoute, Link } from "@tanstack/react-router";
import { FinalCta } from "@/components/final-cta";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site } from "@/lib/site";

export const Route = createFileRoute("/por-que-ter-um-site")({
  head: () => ({
    meta: [
      { title: `Por Que Sua Empresa Precisa de um Site? | ${site.marca}` },
      {
        name: "description",
        content:
          "Por que ter um site: a importância de uma presença digital própria, a diferença em relação a depender só das redes sociais e o que muda para uma empresa sem site.",
      },
      { property: "og:title", content: `Por Que Sua Empresa Precisa de um Site? | ${site.marca}` },
      {
        property: "og:description",
        content:
          "A importância de ter um site próprio e a diferença entre presença digital própria e dependência de redes sociais.",
      },
      { property: "og:url", content: "https://pixel-craft-pro-73.lovable.app/por-que-ter-um-site" },
      { property: "og:type", content: "article" },
    ],
    links: [
      { rel: "canonical", href: "https://pixel-craft-pro-73.lovable.app/por-que-ter-um-site" },
    ],
  }),
  component: PorQue,
});

/** Resumo lateral da página: três ideias curtas. */
const resumo: [string, string][] = [
  ["Presença própria", "Domínio, conteúdo e estrutura pertencem ao negócio."],
  ["Informação completa", "Serviços, horários e contato sem depender de rolagem de feed."],
  ["Base para campanhas", "Anúncios e redes sociais levam sempre para o mesmo destino."],
];

/** Página educativa sobre a importância de ter um site próprio. */
function PorQue() {
  return (
    <>
      <Section
        titleAs="h1"
        eyebrow="Presença digital"
        title={
          <>
            Por que ter um <em>site</em>?
          </>
        }
        intro="Um site não substitui redes sociais nem garante vendas. Ele é a base: o lugar onde as informações do seu negócio ficam completas, organizadas e sob seu controle."
      >
        <div className="mt-16 grid gap-16 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal as="article" className="space-y-6 text-lg leading-relaxed text-bark">
            <h2 className="text-4xl text-ink">Redes sociais x presença digital própria</h2>
            <p>
              Redes sociais são excelentes para alcance e relacionamento, mas o formato é do
              aplicativo, não seu. O conteúdo some no feed, o alcance muda conforme regras que você
              não controla e as informações essenciais ficam espalhadas entre publicações antigas.
            </p>
            <p>
              Um site funciona de outra forma: as informações ficam paradas, organizadas e
              disponíveis a qualquer momento. O domínio, o conteúdo e a estrutura pertencem ao
              negócio.
            </p>
            <h2 className="pt-6 text-4xl text-ink">O que acontece com uma empresa sem site</h2>
            <p>
              Nada dramático, mas normalmente algumas fricções aparecem: quem pesquisa encontra
              informações desencontradas, não confirma horários, não entende o escopo do serviço e
              acaba desistindo antes de perguntar.
            </p>
            <h2 className="pt-6 text-4xl text-ink">Como aparecer no Google</h2>
            <p>
              Aparecer em pesquisas depende de vários fatores: conteúdo útil, estrutura técnica
              correta, tempo e concorrência do termo. O que um site bem construído faz é remover
              obstáculos técnicos: títulos, descrições, headings, URLs, sitemap, velocidade e dados
              estruturados, para que o conteúdo possa ser encontrado e compreendido.
            </p>
            <p>
              Nenhum profissional sério garante posição específica no Google. O que se pode garantir
              é uma base técnica correta e conteúdo pensado para pessoas.
            </p>
          </Reveal>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={120}>
              <p className="eyebrow">Resumo</p>
              <ul className="mt-6 border-t border-ink/20">
                {resumo.map(([titulo, texto]) => (
                  <li key={titulo} className="border-b border-ink/20 py-6">
                    <h3 className="font-display text-2xl text-ink">{titulo}</h3>
                    <p className="mt-2 text-base leading-relaxed text-bark">{texto}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>

        <Reveal className="mt-14 flex flex-wrap gap-3">
          <Link to="/contato" className="btn-base btn-primary">
            Falar sobre o site do meu negócio
          </Link>
          <Link to="/servicos" className="btn-base btn-ghost">
            Ver os serviços
          </Link>
        </Reveal>
      </Section>
      <FinalCta />
    </>
  );
}
