import { createFileRoute, Link } from "@tanstack/react-router";
import fotoJoseLucas from "@/assets/jose-lucas.webp";
import { ArchPhoto } from "@/components/arch-photo";
import { FinalCta } from "@/components/final-cta";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site, whatsappLink } from "@/lib/site";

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
        title={
          <>
            Prazer, sou o <em>{site.nome}</em>
          </>
        }
        intro="Há dois anos venho adquirindo conhecimento em marketing e desenvolvimento web. Agora coloco todo esse conhecimento em prática."
      >
        <div className="mt-16 grid items-start gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="mx-auto w-full max-w-[420px] lg:sticky lg:top-28 lg:mx-0">
            <ArchPhoto
              src={fotoJoseLucas}
              alt={`${site.nome}, desenvolvedor web, retrato em fundo escuro`}
              width={941}
              height={1672}
            />
          </Reveal>
          <Reveal delay={100} className="space-y-6 text-lg leading-relaxed text-bark">
            <h2 className="text-4xl text-ink">Como eu trabalho</h2>
            <p>
              Primeiro busco entender o negócio do cliente: o que ele faz, quem são seus principais
              clientes, quais as dúvidas mais frequentes sobre o serviço oferecido e outras
              informações essenciais para compreender a operação por completo.
            </p>
            <p>
              Em seguida, defino qual tipo de layout se encaixa melhor no nicho. Analiso as fontes
              mais adequadas, como organizar textos e fotos, como estruturar as páginas, o que será
              dito e de que forma. Tudo isso influencia diretamente na estrutura e na divulgação do
              site.
            </p>
            <p>
              Organização é um dos principais pilares do sucesso. Ao entregar algo visualmente
              organizado e funcional, um site pode transformar uma pessoa ou um pequeno negócio em
              uma referência. Por fim, reviso desempenho, textos e SEO antes da entrega, e explico
              como manter o site atualizado no dia a dia.
            </p>
            <h2 className="pt-6 text-4xl text-ink">No que eu acredito</h2>
            <p>
              Transparência nos negócios, prazos seguidos à risca e uma boa relação entre
              contratante e contratado tornam possíveis projetos inimagináveis. Sem promessas
              inalcançáveis: mais estratégia e execução. Seu sucesso depende do seu empenho.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="Contato profissional"
        title={
          <>
            Onde me <em>encontrar</em>
          </>
        }
      >
        <Reveal className="mt-12 grid gap-10 border-t border-ink/20 pt-8 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">E-mail</p>
            <a
              href={`mailto:${site.email}`}
              className="link-line mt-2 inline-block break-all font-display text-2xl text-ink md:text-3xl"
            >
              {site.email}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">WhatsApp</p>
            <a
              href={whatsappLink()}
              rel="noopener"
              className="link-line mt-2 inline-block font-display text-2xl text-ink md:text-3xl"
            >
              {site.whatsapp}
            </a>
          </div>
        </Reveal>
        <Reveal className="mt-12 flex flex-wrap gap-3">
          <Link to="/contato" className="btn-base btn-primary">
            Pedir orçamento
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
