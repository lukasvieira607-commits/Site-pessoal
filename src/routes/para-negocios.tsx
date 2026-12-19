import { createFileRoute, Link } from "@tanstack/react-router";
import { FinalCta } from "@/components/final-cta";
import { Ledger, LedgerRow } from "@/components/ledger";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site } from "@/lib/site";

export const Route = createFileRoute("/para-negocios")({
  head: () => ({
    meta: [
      { title: `Site para Pequenos Negócios e Empresas Locais | ${site.marca}` },
      {
        name: "description",
        content:
          "Site para pequenos negócios, empresas e negócios locais: como cada segmento pode usar um site para apresentar serviços, informar clientes e facilitar o contato.",
      },
      {
        property: "og:title",
        content: `Site para Pequenos Negócios e Empresas Locais | ${site.marca}`,
      },
      {
        property: "og:description",
        content:
          "Como restaurantes, clínicas, lojas, autônomos e empresas locais podem se beneficiar de um site próprio.",
      },
      { property: "og:url", content: "https://pixel-craft-pro-73.lovable.app/para-negocios" },
    ],
    links: [{ rel: "canonical", href: "https://pixel-craft-pro-73.lovable.app/para-negocios" }],
  }),
  component: ParaNegocios,
});

/** Segmentos atendidos e o que um site faz por cada um. */
const segmentos: [string, string][] = [
  [
    "Restaurantes",
    "Cardápio atualizado, horários, formas de pedido e localização em um endereço oficial.",
  ],
  ["Bares", "Programação, ambiente e informações práticas para quem está decidindo onde ir."],
  ["Barbearias", "Serviços, valores e um caminho curto até o agendamento."],
  ["Salões de beleza", "Apresentação dos trabalhos, especialidades da equipe e contato direto."],
  ["Clínicas", "Especialidades, convênios e orientações para o primeiro atendimento."],
  ["Consultórios", "Informações sobre o profissional, área de atuação e agendamento."],
  ["Advogados", "Áreas do direito atendidas, apresentadas com a sobriedade que a profissão exige."],
  ["Contadores", "Serviços contábeis explicados de forma simples para quem não é da área."],
  ["Imobiliárias", "Apresentação institucional e canal central para interessados em imóveis."],
  ["Lojas", "Vitrine de produtos, condições de entrega e canais de atendimento."],
  ["Prestadores de serviços", "O que é feito, como é feito e como pedir um orçamento."],
  ["Profissionais autônomos", "Uma apresentação profissional independente das redes sociais."],
  ["Empresas locais", "Informações confiáveis para quem pesquisa por negócios da região."],
  ["Pequenos negócios", "Uma presença enxuta, rápida e fácil de manter atualizada."],
];

/** Página com os segmentos de negócio atendidos e o que cada um ganha com um site. */
function ParaNegocios() {
  return (
    <>
      <Section
        titleAs="h1"
        eyebrow="Para negócios"
        title={
          <>
            Site para pequenos negócios, empresas e <em>negócios locais</em>
          </>
        }
        intro="A estrutura muda conforme o segmento. O que não muda é o objetivo: deixar claro o que o negócio faz e facilitar o contato de quem já está procurando."
      >
        <Reveal className="mt-16">
          <Ledger>
            {segmentos.map(([nome, texto]) => (
              <LedgerRow key={nome} title={nome}>
                {texto}
              </LedgerRow>
            ))}
          </Ledger>
        </Reveal>
      </Section>

      <Section
        eyebrow="O ponto em comum"
        title={
          <>
            Quem pesquisa quer decidir <em>rápido</em>
          </>
        }
        intro="Na maior parte das vezes, a pessoa já tem interesse. Ela só precisa confirmar que o negócio existe, que atende o que ela procura e como falar com você."
      >
        <Reveal className="mt-12 flex flex-wrap gap-3">
          <Link to="/servicos" className="btn-base btn-primary">
            Ver os serviços
          </Link>
          <Link to="/por-que-ter-um-site" className="btn-base btn-ghost">
            Por que ter um site
          </Link>
        </Reveal>
      </Section>
      <FinalCta />
    </>
  );
}
