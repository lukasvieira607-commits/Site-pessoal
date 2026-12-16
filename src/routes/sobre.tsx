import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Card } from "@/components/section";
import { FinalCta } from "@/components/final-cta";
import { site } from "@/lib/site";
import fotoJoseLucas from "@/assets/jose-lucas.webp";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: `Sobre ${site.nome} | Criação de Sites Profissionais` },
      {
        name: "description",
        content: `Conheça ${site.nome}, da ${site.marca}: criação de sites profissionais com atendimento em nível nacional. Como trabalho e no que acredito em cada projeto web.`,
      },
      { property: "og:title", content: `Sobre ${site.nome} | Criação de Sites Profissionais` },
      {
        property: "og:description",
        content: `Conheça a história e a forma de trabalho de ${site.nome}, criador de sites profissionais.`,
      },
      { property: "og:url", content: "https://pixel-craft-pro-73.lovable.app/sobre" },
      { property: "og:type", content: "profile" },
    ],
    links: [{ rel: "canonical", href: "https://pixel-craft-pro-73.lovable.app/sobre" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            name: site.nome,
            jobTitle: site.atuacao,
            description: site.descricao,
          },
        }),
      },
    ],
  }),
  component: Sobre,
});

/** Página sobre: história, forma de trabalho e canais de contato. */
function Sobre() {
  return (
    <>
      <Section
        titleAs="h1"
        eyebrow="Sobre"
        title={`${site.nome}, criador de sites profissionais`}
        intro="Há dois anos venho adquirindo conhecimento em marketing e desenvolvimento web. Agora coloco todo esse conhecimento em prática"
      >
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <figure className="card-surface overflow-hidden p-0">
            <img
              src={fotoJoseLucas}
              alt={`${site.nome}, criador de sites profissionais, retrato em fundo escuro`}
              width={941}
              height={1672}
              className="aspect-4/5 w-full object-cover object-top"
              loading="lazy"
            />
          </figure>

          <div className="space-y-5 text-base leading-relaxed text-mist">
            <h2 className="text-2xl text-paper">Como eu trabalho</h2>
            <p>
              Primeiro busco entender o negócio do cliente: o que ele faz, quem são seus principais
              clientes, quais as dúvidas mais frequentes sobre o serviço oferecido e outras
              informações essenciais para compreender a operação por completo
            </p>
            <p>
              Em seguida, defino qual tipo de layout se encaixa melhor no nicho. Analiso as fontes
              mais adequadas, como organizar textos e fotos, como estruturar as páginas, o que será
              dito e de que forma. Tudo isso influencia diretamente na estrutura e na divulgação do
              site
            </p>
            <p>
              Organização é um dos principais pilares do sucesso. Ao entregar algo visualmente
              organizado e funcional, um site pode transformar uma pessoa ou um pequeno negócio em
              uma referência. Por fim, reviso desempenho, textos e SEO antes da entrega, e explico
              como manter o site atualizado no dia a dia
            </p>
            <h2 className="pt-4 text-2xl text-paper">No que eu acredito</h2>
            <p>
              Transparência nos negócios, prazos seguidos à risca e uma boa relação entre
              contratante e contratado tornam possíveis projetos inimagináveis. Sem promessas
              inalcançáveis: mais estratégia e execução. Seu sucesso depende do seu empenho
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Contato profissional" title="Onde me encontrar">
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Card title="E-mail">{site.email}</Card>
          <Card title="WhatsApp">{site.whatsapp}</Card>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/servicos" className="btn-base btn-quiet">
            Ver serviços de criação de sites
          </Link>
          <Link to="/contato" className="btn-base btn-quiet">
            Solicitar orçamento
          </Link>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
