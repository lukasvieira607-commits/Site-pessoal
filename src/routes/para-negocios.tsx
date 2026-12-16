import { createFileRoute, Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Calculator,
  MapPin,
  Scale,
  Scissors,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Store,
  User,
  UserRound,
  Utensils,
  Wine,
  Wrench,
} from "lucide-react";
import { Section, Card } from "@/components/section";
import { FinalCta } from "@/components/final-cta";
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

/** Segmentos atendidos, cada um com o ícone que o representa. */
const segmentos: { nome: string; texto: string; icon: LucideIcon }[] = [
  {
    nome: "Restaurantes",
    texto: "Cardápio atualizado, horários, formas de pedido e localização em um endereço oficial",
    icon: Utensils,
  },
  {
    nome: "Bares",
    texto: "Programação, ambiente e informações práticas para quem está decidindo onde ir",
    icon: Wine,
  },
  {
    nome: "Barbearias",
    texto: "Serviços, valores e um caminho curto até o agendamento",
    icon: Scissors,
  },
  {
    nome: "Salões de beleza",
    texto: "Apresentação dos trabalhos, especialidades da equipe e contato direto",
    icon: Sparkles,
  },
  {
    nome: "Clínicas",
    texto: "Especialidades, convênios e orientações para o primeiro atendimento",
    icon: Stethoscope,
  },
  {
    nome: "Consultórios",
    texto: "Informações sobre o profissional, área de atuação e agendamento",
    icon: UserRound,
  },
  {
    nome: "Advogados",
    texto: "Áreas do direito atendidas, apresentadas com a sobriedade que a profissão exige",
    icon: Scale,
  },
  {
    nome: "Contadores",
    texto: "Serviços contábeis explicados de forma simples para quem não é da área",
    icon: Calculator,
  },
  {
    nome: "Imobiliárias",
    texto: "Apresentação institucional e canal central para interessados em imóveis",
    icon: Building2,
  },
  {
    nome: "Lojas",
    texto: "Vitrine de produtos, condições de entrega e canais de atendimento",
    icon: ShoppingBag,
  },
  {
    nome: "Prestadores de serviços",
    texto: "O que é feito, como é feito e como pedir um orçamento",
    icon: Wrench,
  },
  {
    nome: "Profissionais autônomos",
    texto: "Uma apresentação profissional independente das redes sociais",
    icon: User,
  },
  {
    nome: "Empresas locais",
    texto: "Informações confiáveis para quem pesquisa por negócios da região",
    icon: MapPin,
  },
  {
    nome: "Pequenos negócios",
    texto: "Uma presença enxuta, rápida e fácil de manter atualizada",
    icon: Store,
  },
];

/** Página com os segmentos de negócio atendidos e o que cada um ganha com um site. */
function ParaNegocios() {
  return (
    <>
      <Section
        titleAs="h1"
        eyebrow="Para negócios"
        title="Site para pequenos negócios, empresas e negócios locais"
        intro="A estrutura muda conforme o segmento. O que não muda é o objetivo: deixar claro o que o negócio faz e facilitar o contato de quem já está procurando"
      >
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {segmentos.map(({ nome, texto, icon }) => (
            <Card key={nome} title={nome} icon={icon} eyebrow="Por que pode se beneficiar">
              {texto}
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="O ponto em comum"
        title="Quem pesquisa quer decidir rápido"
        intro="Na maior parte das vezes, a pessoa já tem interesse. Ela só precisa confirmar que o negócio existe, que atende o que ela procura e como falar com você"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/servicos" className="btn-base btn-quiet">
            Ver os serviços de criação de sites
          </Link>
          <Link to="/por-que-ter-um-site" className="btn-base btn-quiet">
            Por que ter um site
          </Link>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
