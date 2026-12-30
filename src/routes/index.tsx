import { createFileRoute, Link } from "@tanstack/react-router";
import fotoJoseLucas from "@/assets/jose-lucas.webp";
import { ArchPhoto } from "@/components/arch-photo";
import { FinalCta } from "@/components/final-cta";
import { Ledger, LedgerRow } from "@/components/ledger";
import { Marquee } from "@/components/marquee";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { Reveal } from "@/components/reveal";
import { Ribbon } from "@/components/ribbon";
import { Section } from "@/components/section";
import { projetos } from "@/lib/projetos";
import { servicos } from "@/lib/servicos";
import { site, whatsappLink } from "@/lib/site";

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

/** Segmentos exibidos na faixa de palavras. */
const segmentos = [
  "Restaurantes",
  "Barbearias",
  "Clínicas",
  "Advogados",
  "Imobiliárias",
  "Lojas",
  "Salões",
  "Contadores",
  "Autônomos",
];

/** Situações de quem ainda não tem um site. */
const semSite = [
  "Informações espalhadas entre redes sociais, mapas e indicações",
  "Dependência de plataformas que você não controla",
  "Nenhuma apresentação oficial dos seus serviços",
  "Dúvidas sobre preço, prazo e escopo que ficam sem resposta",
  "Nenhum endereço central para divulgar",
  "Menos chance de aparecer em pesquisas",
];

/** O que muda quando o negócio passa a ter um site. */
const comSite = [
  "Um endereço seu, que não muda quando a rede social muda",
  "A primeira impressão de quem pesquisa o nome da empresa",
  "Horários, serviços, localização e contato em um lugar só",
  "Espaço para explicar com calma o que você faz",
  "Um destino único para anúncios, redes sociais e indicações",
  "Domínio, conteúdo e estrutura pertencem ao negócio",
];

/** Etapas do trabalho, da conversa inicial à publicação. */
const etapas: [string, string][] = [
  [
    "Conversa",
    "Você me conta o que o negócio faz, para quem vende e o que os clientes mais perguntam.",
  ],
  ["Planejamento", "Definimos as páginas, o texto de cada uma e a ordem das informações."],
  [
    "Construção",
    "Monto o site pensando primeiro no celular, com imagens leves e texto fácil de ler.",
  ],
  [
    "Publicação",
    "O site vai ao ar no seu domínio. Antes, reviso desempenho, texto e SEO. Depois, explico como mantê-lo atualizado.",
  ],
];

/** O que vai em todo projeto. */
const emTodoProjeto = [
  "Layout feito para o seu negócio, sem template genérico",
  "Versão para celular pensada desde o início",
  "Poucos scripts e imagens leves, para carregar rápido",
  "SEO técnico: títulos, descrições, sitemap e dados estruturados",
  "Conversa direta, sem jargão técnico",
  "Cada página leva o visitante até o contato",
  "Estrutura pronta para receber novas páginas e blog",
];

/** Perguntas frequentes sobre criação de sites. */
const faq: [string, string][] = [
  [
    "Quanto custa um site?",
    "Depende de quantas páginas, de quanto conteúdo e de quais funcionalidades você precisa. Depois de conversarmos, você recebe um orçamento com o valor fechado antes de começarmos.",
  ],
  [
    "Quanto tempo leva?",
    "O prazo vai na proposta e depende do tamanho do projeto e de quando você me envia textos e imagens. O que combinamos, eu cumpro.",
  ],
  [
    "Preciso ter domínio e hospedagem?",
    "Sim. O site precisa de um endereço (domínio) e de um lugar para ficar no ar (hospedagem). Posso te orientar na escolha e cuidar da publicação.",
  ],
  [
    "O site funciona no celular?",
    "Funciona. Começo o desenvolvimento pela versão de celular e depois adapto para tablet e computador.",
  ],
  [
    "Posso mudar o site depois?",
    "Pode. A estrutura já nasce pronta para novas páginas, textos e imagens.",
  ],
  [
    "O site vai aparecer no Google?",
    "Entrego o site com a base técnica certa para o Google encontrar e entender as páginas. Posição específica ninguém pode garantir, e vale desconfiar de quem garante.",
  ],
  ["Dá para ter botão de WhatsApp?", "Dá. O botão abre a conversa já com uma mensagem inicial."],
  [
    "Já tenho um site. Dá para refazer?",
    "Dá. Primeiro avalio o que existe e digo o que vale manter e o que precisa ser refeito.",
  ],
];

/** Divide uma frase em palavras animadas. `inicio` define a ordem de entrada de cada palavra. */
function Palavras({ texto, inicio }: { texto: string; inicio: number }) {
  return (
    <>
      {texto.split(" ").map((palavra, i) => (
        <span key={`${palavra}-${i}`}>
          <span className="hero-word" style={{ "--i": inicio + i } as React.CSSProperties}>
            {palavra}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

/** Marca de seleção desenhada, usada na lista do que vai em todo projeto. */
function Tick() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="tick mt-1 size-5 shrink-0 text-clay">
      <path
        d="M4 12.5l5 5L20 6.5"
        pathLength="1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Página inicial: hero animado, segmentos, apresentação, serviços, portfólio, processo e perguntas. */
function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-76px)] flex-col items-center overflow-hidden px-5 pb-40 pt-12 text-center md:pt-16">
        <Ribbon />

        <p
          className="fade-up relative z-10 text-sm font-medium text-bark"
          style={{ "--d": "0ms" } as React.CSSProperties}
        >
          {site.nome}, desenvolvedor web independente
        </p>

        <h1 className="relative z-10 mt-6 text-[clamp(44px,8.4vw,124px)] leading-[0.94] tracking-[-0.035em] text-ink">
          <span className="block">
            <Palavras texto="O cliente procura." inicio={0} />
          </span>
          <span className="block">
            <Palavras texto="O seu site" inicio={3} />
            <span className="hero-word relative" style={{ "--i": 5 } as React.CSSProperties}>
              <em>responde</em>
              <svg
                viewBox="0 0 200 14"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="swash absolute -bottom-1 left-0 h-[0.16em] w-full text-clay"
              >
                <path
                  d="M3 9 C 40 2, 70 13, 105 7 S 170 3, 197 8"
                  pathLength="1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </span>
        </h1>

        <p
          className="fade-up relative z-10 mt-8 max-w-2xl text-lg leading-relaxed text-bark"
          style={{ "--d": "1100ms" } as React.CSSProperties}
        >
          Sites para negócios locais, pequenas empresas e autônomos, em todo o Brasil. Serviços,
          endereço e contato num só lugar, e rápidos no celular.
        </p>

        <div
          className="fade-up relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3"
          style={{ "--d": "1250ms" } as React.CSSProperties}
        >
          <Link to="/contato" className="btn-base btn-primary">
            Pedir orçamento
          </Link>
          <a href="#como-funciona" className="btn-base btn-ghost">
            Ver como funciona
          </a>
        </div>

        <a
          href="#segmentos"
          aria-label="Rolar para o próximo bloco"
          className="fade-up relative z-10 mt-12 flex flex-col items-center gap-3"
          style={{ "--d": "1600ms" } as React.CSSProperties}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone">
            Role para ver mais
          </span>
          <span
            aria-hidden="true"
            className="flex h-8 w-5 justify-center rounded-full border border-ink/40 pt-1.5"
          >
            <span className="cue-dot block size-1 rounded-full bg-clay" />
          </span>
        </a>
      </section>

      <section id="segmentos" className="scroll-mt-24 border-y border-ink/15 py-8 md:py-10">
        <Marquee
          items={segmentos}
          className="font-display text-[clamp(40px,6.5vw,92px)] leading-[1.1] tracking-[-0.03em] text-ink"
        />
      </section>

      <Section
        eyebrow="Quem sou"
        title={
          <>
            Um site feito por quem <em>conversa</em> com você
          </>
        }
      >
        <div className="mt-16 grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="mx-auto w-full max-w-[420px] lg:mx-0">
            <ArchPhoto
              src={fotoJoseLucas}
              alt={`${site.nome}, desenvolvedor web, de terno em fundo escuro`}
              width={941}
              height={1672}
            />
          </Reveal>

          <Reveal delay={120} className="space-y-6 text-lg leading-relaxed text-bark">
            <p>
              Sou o {site.nome} e estudo marketing e desenvolvimento web há dois anos. Agora aplico
              isso na prática, em sites para negócios reais.
            </p>
            <p>
              Antes de abrir o editor, quero saber o que o seu negócio vende, para quem e o que os
              clientes mais perguntam. Com isso, escrevemos os textos juntos e eu monto um site
              rápido, fácil de ler no celular e simples de manter.
            </p>
            <p>
              Não prometo resultado que não depende de mim. Prometo clareza, prazo cumprido e um
              trabalho bem feito.
            </p>
            <div className="pt-4">
              <Link to="/sobre" className="btn-base btn-ghost">
                Ler minha história
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="O que eu faço"
        title={
          <>
            Do site completo à <em>página única</em>
          </>
        }
        intro="Cada projeto tem o tamanho que o negócio precisa. Não vendo pacote fechado com funcionalidade que você não vai usar."
      >
        <Reveal className="mt-14">
          <Ledger>
            {servicos.map((s) => (
              <LedgerRow key={s.slug} title={s.titulo} hash={s.slug} link>
                {s.resumo}
              </LedgerRow>
            ))}
          </Ledger>
        </Reveal>
      </Section>

      <Section
        id="projetos"
        eyebrow="Meu trabalho"
        title="Projetos"
        intro={
          projetos.length === 0
            ? "Aqui só entram trabalhos reais, com segmento, problema e solução. Prefiro não mostrar exemplos inventados. Enquanto isso, me conte sobre o seu negócio e eu mostro como o site seria estruturado."
            : "Trabalhos reais, do jeito que estão no ar. Cada projeto mostra o que o site entrega para o negócio."
        }
      >
        <ProjectsShowcase />
        {projetos.length === 0 && (
          <Reveal className="mt-14">
            <Link to="/contato" className="btn-base btn-primary">
              Contar sobre o meu negócio
            </Link>
          </Reveal>
        )}
      </Section>

      <section className="bg-ink py-16 text-paper md:py-24">
        <div className="container-page">
          <Reveal className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ochre">
              Por que ter um site
            </p>
            <h2 className="mt-6 text-[clamp(36px,5.4vw,68px)] leading-[1.02] tracking-[-0.025em]">
              Quando alguém procura o seu negócio, o que <em>encontra</em>?
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75 md:text-xl">
              Um site não substitui as redes sociais e não garante vendas. Ele reúne em um só lugar
              o que o cliente precisa saber, e esse lugar é seu.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-[22px] border border-paper/20 p-8 md:p-10">
              <h3 className="font-display text-3xl italic text-paper/70">Sem site</h3>
              <ul className="mt-6 divide-y divide-paper/15">
                {semSite.map((item) => (
                  <li key={item} className="py-3.5 text-[15px] leading-relaxed text-paper/70">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={140} className="rounded-[22px] bg-paper p-8 text-ink md:p-10">
              <h3 className="font-display text-3xl italic text-clay">Com site</h3>
              <ul className="mt-6 divide-y divide-ink/15">
                {comSite.map((item) => (
                  <li key={item} className="py-3.5 text-[15px] leading-relaxed text-bark">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <Link to="/por-que-ter-um-site" className="btn-base btn-outline-light">
              Entender por que ter um site
            </Link>
          </Reveal>
        </div>
      </section>

      <Section
        id="como-funciona"
        eyebrow="Como funciona"
        title={
          <>
            Do primeiro contato até o site <em>no ar</em>
          </>
        }
      >
        <ol className="mt-16 border-t border-ink/20">
          {etapas.map(([titulo, texto], i) => (
            <Reveal
              as="li"
              key={titulo}
              delay={i * 80}
              className="grid gap-3 border-b border-ink/20 py-8 md:grid-cols-[120px_1fr_1.2fr] md:items-baseline md:gap-8 md:py-10"
            >
              <span
                aria-hidden="true"
                className="font-display text-6xl italic leading-none text-clay md:text-7xl"
              >
                {i + 1}
              </span>
              <h3 className="font-display text-3xl tracking-[-0.02em] text-ink md:text-4xl">
                {titulo}
              </h3>
              <p className="max-w-lg text-base leading-relaxed text-bark">{texto}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="Incluído"
        title={
          <>
            O que você <em>leva</em> em cada projeto
          </>
        }
      >
        <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
          {emTodoProjeto.map((item, i) => (
            <Reveal
              as="li"
              key={item}
              delay={(i % 4) * 70}
              className="flex gap-4 border-t border-ink/15 py-5 text-lg leading-snug text-ink"
            >
              <Tick />
              {item}
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section
        eyebrow="Dúvidas frequentes"
        title={
          <>
            O que costumam me <em>perguntar</em>
          </>
        }
      >
        <Reveal className="faq mt-14 border-t border-ink/20">
          {faq.map(([q, a]) => (
            <details key={q} className="group border-b border-ink/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-2xl leading-snug tracking-[-0.015em] text-ink transition-colors marker:hidden hover:text-clay md:text-[28px] [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  aria-hidden="true"
                  className="relative size-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-current" />
                </span>
              </summary>
              <p className="max-w-3xl pb-7 text-base leading-relaxed text-bark">{a}</p>
            </details>
          ))}
        </Reveal>
        <p className="mt-8 text-base text-bark">
          Ficou alguma dúvida?{" "}
          <a href={whatsappLink()} rel="noopener" className="link-line font-medium text-clay">
            Me chame no WhatsApp
          </a>
          .
        </p>
      </Section>

      <FinalCta />
    </>
  );
}
