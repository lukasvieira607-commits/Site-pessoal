import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Card } from "@/components/section";
import { FinalCta } from "@/components/final-cta";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { projetos } from "@/lib/projetos";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Building2,
  Gauge,
  Globe,
  KeyRound,
  LayoutTemplate,
  MapPin,
  Palette,
  Plus,
  RefreshCcw,
  Scale,
  Scissors,
  SearchCheck,
  ShoppingBag,
  Smartphone,
  MessageCircle,
  Stethoscope,
  Store,
  Target,
  TrendingUp,
  User,
  Utensils,
  Wrench,
} from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import fotoJoseLucas from "@/assets/jose-lucas.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Criação de Sites Profissionais para Pequenos Negócios | ${site.marca}` },
      {
        name: "description",
        content:
          "Criação de sites profissionais para empresas, pequenos negócios e profissionais autônomos. Sites modernos, rápidos e preparados para SEO, com foco em confiança e contato.",
      },
      {
        property: "og:title",
        content: `Criação de Sites Profissionais para Pequenos Negócios | ${site.marca}`,
      },
      {
        property: "og:description",
        content:
          "Sites modernos, rápidos e profissionais para negócios que querem ser encontrados e transmitir confiança.",
      },
      { property: "og:url", content: "https://pixel-craft-pro-73.lovable.app/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://pixel-craft-pro-73.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.marca,
          alternateName: site.nome,
          inLanguage: "pt-BR",
          description: site.descricao,
        }),
      },
    ],
  }),
  component: Home,
});

/** Serviços exibidos na grade da página inicial, cada um com seu ícone. */
const servicos: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Criação de sites profissionais",
    text: "Site institucional completo, com estrutura clara de páginas, conteúdo organizado e caminho direto até o contato",
    icon: Globe,
  },
  {
    title: "Landing pages",
    text: "Páginas focadas em uma única mensagem e uma única ação, úteis para campanhas e divulgação de um serviço específico",
    icon: LayoutTemplate,
  },
  {
    title: "Sites para pequenos negócios",
    text: "Uma apresentação enxuta e profissional para quem precisa mostrar serviços, localização e formas de contato",
    icon: Store,
  },
  {
    title: "Reformulação de sites",
    text: "Revisão de estrutura, conteúdo e aparência de um site existente que já não representa bem o negócio",
    icon: RefreshCcw,
  },
  {
    title: "Estruturação básica de SEO",
    text: "Títulos, descrições, headings, URLs e dados estruturados organizados para que o conteúdo seja compreendido pelos buscadores",
    icon: SearchCheck,
  },
  {
    title: "Adequação mobile e performance",
    text: "Layout confortável no celular, imagens otimizadas e carregamento leve, priorizando velocidade sobre efeitos",
    icon: Smartphone,
  },
];

/** Segmentos atendidos, com o ícone que representa cada um. */
const segmentos: { nome: string; texto: string; icon: LucideIcon }[] = [
  {
    nome: "Restaurantes e bares",
    texto:
      "Cardápio, horários e localização em um endereço oficial, sem depender só de redes sociais",
    icon: Utensils,
  },
  {
    nome: "Barbearias e salões",
    texto: "Serviços, referências visuais do trabalho e um caminho direto para agendamento",
    icon: Scissors,
  },
  {
    nome: "Clínicas e consultórios",
    texto: "Especialidades, equipe e orientações claras para quem procura atendimento",
    icon: Stethoscope,
  },
  {
    nome: "Advogados e contadores",
    texto: "Áreas de atuação apresentadas com sobriedade, reforçando credibilidade profissional",
    icon: Scale,
  },
  {
    nome: "Imobiliárias",
    texto: "Apresentação institucional e canal central para contato de interessados",
    icon: Building2,
  },
  {
    nome: "Lojas e comércio local",
    texto:
      "Vitrine de produtos, condições de atendimento e informações de contato sempre atualizadas",
    icon: ShoppingBag,
  },
  {
    nome: "Prestadores de serviços",
    texto: "Explicação do que é feito, para quem e como solicitar um orçamento",
    icon: Wrench,
  },
  {
    nome: "Profissionais autônomos",
    texto: "Uma página que apresenta seu trabalho com a mesma seriedade de uma empresa estruturada",
    icon: User,
  },
];

/** Motivos pelos quais um site importa para um negócio. */
const motivos: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Presença digital própria",
    text: "Um endereço que continua existindo mesmo que uma rede social mude de regras ou perca alcance",
    icon: Globe,
  },
  {
    title: "Cartão de visita profissional",
    text: "A primeira impressão de quem pesquisa o nome da sua empresa antes de entrar em contato",
    icon: BadgeCheck,
  },
  {
    title: "Canal oficial de informações",
    text: "Horários, serviços, localização e formas de contato reunidos em um só lugar",
    icon: MapPin,
  },
  {
    title: "Vitrine dos seus serviços",
    text: "Espaço para explicar com calma o que você faz, para quem e de que forma",
    icon: LayoutTemplate,
  },
  {
    title: "Ponto central de campanhas",
    text: "Redes sociais, anúncios e indicações podem levar sempre para o mesmo destino",
    icon: Target,
  },
  {
    title: "Ativo digital do negócio",
    text: "O conteúdo, o domínio e a estrutura pertencem à empresa, não a terceiros",
    icon: KeyRound,
  },
];

/** Diferenciais incluídos em todo projeto. */
const diferenciais: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Design profissional",
    text: "Estética sóbria e consistente, pensada para o tipo de negócio que o site representa",
    icon: Palette,
  },
  {
    title: "Experiência mobile",
    text: "Desenvolvimento começando pelo celular, onde a maior parte das visitas acontece",
    icon: Smartphone,
  },
  {
    title: "Performance",
    text: "Poucos scripts, imagens otimizadas e carregamento leve como prioridade",
    icon: Gauge,
  },
  {
    title: "SEO técnico",
    text: "Títulos, descrições, headings, sitemap, robots e dados estruturados bem configurados",
    icon: SearchCheck,
  },
  {
    title: "Comunicação clara",
    text: "Conversa direta, sem jargão técnico e com etapas explicadas de forma simples",
    icon: MessageCircle,
  },
  {
    title: "Estrutura para conversão",
    text: "Cada página conduz o visitante a entender o serviço e chegar ao contato",
    icon: Target,
  },
  {
    title: "Preparado para crescer",
    text: "Arquitetura que permite adicionar páginas, blog e novos conteúdos depois",
    icon: TrendingUp,
  },
];

/** Etapas do processo de trabalho, da conversa inicial à publicação. */
const etapas: [string, string, string][] = [
  ["01", "Conversa", "Entendo o negócio, o público e o que o site precisa resolver"],
  ["02", "Planejamento", "Definimos páginas, conteúdo e a ordem das informações"],
  ["03", "Construção", "Desenvolvo o site com foco em clareza, velocidade e mobile"],
  ["04", "Publicação", "Colocamos o site no ar no domínio e ajustamos o que for necessário"],
];

/** Situações comuns de quem não tem um site próprio. */
const semSite = [
  "Informações espalhadas entre redes sociais, mapas e indicações",
  "Dependência total de plataformas que você não controla",
  "Ausência de uma apresentação oficial dos serviços",
  "Dificuldade para o cliente entender preços, prazos e escopo",
  "Falta de um endereço digital central para divulgar",
  "Menos oportunidades de aparecer em pesquisas relevantes",
];

/** Itens do selo técnico exibido no canto da foto principal. */
const entregaPadrao = ["mobile_first", "seo_tecnico", "carregamento_leve", "acessivel"];

/** Perguntas frequentes sobre criação de sites. */
const faq: [string, string][] = [
  [
    "Quanto custa criar um site?",
    "O valor depende do número de páginas, do conteúdo e das funcionalidades. O orçamento é montado sob medida e enviado após uma conversa inicial, com o valor fechado antes do início do projeto",
  ],
  [
    "Quanto tempo leva para criar um site?",
    "O prazo é definido na proposta, conforme o escopo e a rapidez no envio dos conteúdos, e é cumprido à risca",
  ],
  [
    "Eu preciso ter domínio e hospedagem?",
    "Sim, o site precisa de um domínio e de um local para ser publicado. Posso orientar na escolha e cuidar da publicação",
  ],
  [
    "O site funciona no celular?",
    "Sim. O desenvolvimento começa pela versão mobile e depois é adaptado para tablet e desktop",
  ],
  [
    "Posso alterar o site depois?",
    "Sim. A estrutura é preparada para receber novas páginas, textos e imagens",
  ],
  [
    "O site pode aparecer no Google?",
    "O site é entregue com a estrutura técnica adequada para ser rastreado e indexado. Nenhum profissional pode garantir posições específicas",
  ],
  [
    "O site pode ter botão de WhatsApp?",
    "Sim, com link direto que abre a conversa já com uma mensagem inicial",
  ],
  [
    "Meu site atual pode ser reformulado?",
    "Sim. Avalio a estrutura existente e proponho o que faz sentido reorganizar ou refazer",
  ],
];

/** Ficha de apresentação exibida ao lado do texto "Quem sou". */
const ficha: [string, string][] = [
  ["nome", site.nome],
  ["marca", site.marca],
  ["atuação", site.atuacao],
  ["abrangência", site.abrangencia],
  ["foco", "Negócios locais, pequenas empresas e autônomos"],
];

/** Página inicial: hero, apresentação, serviços, portfólio, processo, diferenciais e FAQ. */
function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px]"
        />
        <div className="container-page pb-16 pt-14 md:pb-24 md:pt-20">
          <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="reveal">
              <p className="tag-mono">
                <span aria-hidden="true" className="status-dot" />
                {site.atuacao}
              </p>
              <h1 className="mt-7 text-[40px] leading-[1.03] text-paper md:text-[68px]">
                Seu negócio merece uma{" "}
                <span className="text-gradient">presença digital profissional</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
                Eu crio sites modernos, rápidos e profissionais para empresas e pequenos negócios
                que querem ser encontrados, transmitir confiança e apresentar seus serviços de forma
                clara
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/contato" className="btn-base btn-primary">
                  Quero criar meu site
                </Link>
                <a href="#como-funciona" className="btn-base btn-quiet">
                  Ver como funciona
                </a>
              </div>
              <ul className="mt-9 flex flex-wrap gap-2">
                {["Mobile first", "SEO técnico", "Carregamento leve", "Acessível"].map((t) => (
                  <li key={t} className="tag-mono">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ash">Atendemos clientes em nível nacional</p>
            </div>

            <div className="reveal relative mx-auto w-full max-w-[440px] lg:max-w-none">
              <div aria-hidden="true" className="glow-photo absolute -inset-10 -z-10 opacity-90" />
              <div className="frame-corners">
                <figure className="relative overflow-hidden rounded-[14px] border border-graphite bg-onyx">
                  <img
                    src={fotoJoseLucas}
                    alt={`${site.nome}, criador de sites profissionais, de terno em fundo escuro`}
                    width={941}
                    height={1672}
                    className="aspect-4/5 w-full object-cover object-top"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-obsidian via-obsidian/80 to-transparent p-5 pt-20">
                    <p className="font-display text-xl font-semibold text-paper">{site.nome}</p>
                    <p className="mt-0.5 font-mono text-xs text-signal">{site.marca}</p>
                  </figcaption>

                  <div
                    aria-hidden="true"
                    className="absolute left-3 top-3 hidden w-[200px] rounded-xl border border-graphite bg-onyx/85 p-3.5 font-mono text-[11px] backdrop-blur sm:block"
                  >
                    <div className="mb-3 flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-slate" />
                      <span className="size-2 rounded-full bg-slate" />
                      <span className="size-2 rounded-full bg-slate" />
                      <span className="ml-2 text-ash">entrega.ts</span>
                    </div>
                    <p className="text-ash">{"// padrão em todo projeto"}</p>
                    <ul className="mt-2 space-y-1.5">
                      {entregaPadrao.map((item) => (
                        <li key={item} className="flex items-center justify-between gap-2">
                          <span className="text-fog">{item}</span>
                          <span className="text-signal">ok</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Quem sou"
        title={`Sou ${site.nome} e trabalho com ${site.atuacao.toLowerCase()}`}
        intro="Há dois anos venho adquirindo conhecimento em marketing e desenvolvimento web. Agora coloco todo esse conhecimento em prática"
      >
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div>
            <p className="max-w-3xl text-base leading-relaxed text-mist">
              Minha forma de trabalhar é simples: entender o negócio antes de pensar em layout,
              escrever o conteúdo de maneira clara e entregar um site rápido, acessível e fácil de
              manter. Nada de efeitos que atrapalham a leitura ou promessas que não posso cumprir
            </p>
            <div className="mt-8">
              <Link to="/sobre" className="btn-base btn-quiet">
                Conheça minha história
              </Link>
            </div>
          </div>

          <dl className="card-surface font-mono text-[13px]">
            {ficha.map(([chave, valor]) => (
              <div
                key={chave}
                className="flex gap-4 border-b border-graphite py-3 first:pt-0 last:border-b-0 last:pb-0"
              >
                <dt className="w-24 shrink-0 text-signal">{chave}</dt>
                <dd className="text-silver">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        eyebrow="O que eu faço"
        title="Serviços de criação e desenvolvimento de sites"
        intro="Trabalho com projetos sob medida para o tamanho e o momento de cada negócio"
      >
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s, i) => (
            <Card
              key={s.title}
              title={s.title}
              icon={s.icon}
              index={String(i + 1).padStart(2, "0")}
            >
              {s.text}
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/servicos" className="btn-base btn-quiet">
            Conheça o serviço de criação de sites profissionais
          </Link>
        </div>
      </Section>

      <Section
        id="projetos"
        eyebrow="Meu trabalho"
        title="Projetos"
        intro={
          projetos.length === 0
            ? "Os projetos publicados aqui serão apenas trabalhos reais, com segmento, problema e solução. Prefiro não exibir exemplos fictícios: enquanto isso, você pode conversar comigo e ver na prática como o site do seu negócio seria estruturado"
            : "Trabalhos reais, com o segmento, o problema e a solução de cada um"
        }
      >
        <ProjectsShowcase />
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/contato" className="btn-base btn-primary">
            Conversar sobre o meu projeto
          </Link>
          <Link to="/servicos" className="btn-base btn-quiet">
            Ver os serviços
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Por que um site importa"
        title="Seu negócio está sendo encontrado quando alguém procura por ele?"
        intro="Um site bem estruturado pode funcionar como o endereço oficial do seu negócio na internet, um espaço que pertence a você, e não a uma plataforma"
      >
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {motivos.map((m) => (
            <Card key={m.title} title={m.title} icon={m.icon}>
              {m.text}
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/por-que-ter-um-site" className="btn-base btn-quiet">
            Entenda a importância de ter um site
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Para quem eu crio sites"
        title="Negócios locais, pequenas empresas e profissionais autônomos"
        intro="Cada segmento tem uma necessidade diferente. O que muda é o conteúdo e a prioridade das informações"
      >
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {segmentos.map((s) => (
            <Card key={s.nome} title={s.nome} icon={s.icon}>
              {s.texto}
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/para-negocios" className="btn-base btn-quiet">
            Veja como funciona um site para pequenos negócios
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Sem site"
        title="Quando alguém procura pela sua empresa, o que encontra?"
        intro="Não ter um site raramente impede um negócio de funcionar, mas costuma deixar informações espalhadas e dificultar a decisão de quem está pesquisando"
      >
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {semSite.map((item) => (
            <li
              key={item}
              className="flex items-start gap-4 rounded-xl border border-graphite bg-onyx/60 p-5 text-base leading-relaxed text-silver"
            >
              <span aria-hidden="true" className="mt-0.5 font-mono text-signal">
                {">"}
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="como-funciona"
        eyebrow="Como funciona"
        title="Do primeiro contato até o site publicado"
        intro="Quatro etapas simples, sem burocracia e sem linguagem técnica desnecessária"
      >
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[30px] hidden h-px bg-linear-to-r from-signal/60 via-signal-2/40 to-transparent md:block"
          />
          {etapas.map(([n, titulo, texto]) => (
            <li key={n} className="relative">
              <span className="relative z-10 inline-flex size-[60px] items-center justify-center rounded-2xl border border-signal/40 bg-obsidian font-mono text-lg font-medium text-signal shadow-[0_0_30px_-8px_var(--color-signal)]">
                {n}
              </span>
              <h3 className="mt-5 text-xl text-paper">{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-mist">{texto}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Diferenciais" title="O que está incluído em todo projeto">
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {diferenciais.map((d) => (
            <Card
              key={d.title}
              title={d.title}
              icon={d.icon}
              className="sm:last:col-span-2 lg:last:col-span-2"
            >
              {d.text}
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="Dúvidas frequentes" title="Perguntas comuns sobre criação de sites">
        <div className="mt-12 overflow-hidden rounded-2xl border border-graphite bg-onyx/60">
          {faq.map(([q, a]) => (
            <details key={q} className="group border-b border-graphite last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-base font-medium text-bone transition-colors marker:hidden hover:text-paper md:px-7 [&::-webkit-details-marker]:hidden">
                {q}
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-signal transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="max-w-3xl px-5 pb-6 text-[15px] leading-relaxed text-mist md:px-7">
                {a}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-sm text-ash">
          Ficou alguma dúvida?{" "}
          <a href={whatsappLink()} rel="noopener" className="text-signal hover:underline">
            Fale comigo pelo WhatsApp
          </a>
        </p>
      </Section>

      <FinalCta />
    </>
  );
}
