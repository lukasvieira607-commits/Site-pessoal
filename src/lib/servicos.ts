/** Serviço oferecido, com o resumo curto da página inicial e o detalhamento da página de serviços. */
export interface Servico {
  /** Âncora usada na página de serviços (id do bloco). */
  slug: string;
  titulo: string;
  resumo: string;
  texto: string;
  itens: string[];
}

export const servicos: Servico[] = [
  {
    slug: "criacao-de-sites",
    titulo: "Criação de sites",
    resumo: "Do planejamento das páginas à publicação, com o contato sempre a um clique.",
    texto:
      "Faço o projeto inteiro: planejo as páginas, organizo o conteúdo e publico. A navegação é simples e o caminho até o contato fica sempre curto.",
    itens: [
      "Definição das páginas e do conteúdo",
      "Layout sob medida, sem template genérico",
      "Versão para celular como prioridade",
      "Publicação no seu domínio",
    ],
  },
  {
    slug: "sites-para-empresas",
    titulo: "Sites para empresas",
    resumo:
      "Apresenta a empresa, os serviços e o contato e responde às dúvidas antes da primeira conversa.",
    texto:
      "Um site empresarial apresenta a empresa, os serviços e as formas de contato. Ele responde às dúvidas do cliente antes mesmo da primeira conversa.",
    itens: [
      "Páginas institucionais organizadas",
      "Apresentação clara dos serviços",
      "Área de contato e canais oficiais",
      "Base pronta para blog e novas páginas",
    ],
  },
  {
    slug: "landing-pages",
    titulo: "Landing pages",
    resumo: "Uma página, uma mensagem, uma ação. Boa para campanhas e lançamentos.",
    texto:
      "Uma página com uma mensagem e uma ação. Funciona bem em campanhas, lançamentos e na divulgação de um serviço específico.",
    itens: ["Mensagem única e direta", "Estrutura enxuta e rápida", "Ação principal em destaque"],
  },
  {
    slug: "reformulacao",
    titulo: "Reformulação de sites",
    resumo: "Avalio o que já existe, mantenho o que funciona e refaço o resto.",
    texto:
      "Para sites desatualizados, lentos ou confusos. Primeiro avalio estrutura, conteúdo e desempenho. Depois proponho o que mudar.",
    itens: [
      "Diagnóstico da estrutura atual",
      "Reorganização do conteúdo",
      "Correções de desempenho e de celular",
    ],
  },
  {
    slug: "seo-tecnico",
    titulo: "SEO técnico",
    resumo:
      "Títulos, descrições, URLs e dados estruturados no lugar certo para o Google entender cada página.",
    texto:
      "A base para os buscadores entenderem o conteúdo: título e descrição únicos por página, URLs limpas, sitemap, robots e dados estruturados.",
    itens: [
      "Title e meta description por página",
      "URLs amigáveis e canonical",
      "Sitemap, robots e JSON-LD",
    ],
  },
  {
    slug: "celular-e-velocidade",
    titulo: "Celular e velocidade",
    resumo:
      "Muita gente vai abrir o seu site no celular. Ele precisa carregar rápido e ser fácil de ler.",
    texto:
      "Imagens otimizadas, poucos scripts e um layout confortável no celular. Priorizo velocidade e leitura, não efeito.",
    itens: ["Imagens em formatos modernos", "Carregamento leve", "Sem rolagem lateral no celular"],
  },
  {
    slug: "canais-de-atendimento",
    titulo: "WhatsApp e contato",
    resumo: "Link direto para o WhatsApp com mensagem pronta, e-mail e redes sociais.",
    texto:
      "Links diretos para WhatsApp, e-mail e redes sociais, sempre à mão e sem cobrir o conteúdo da página.",
    itens: [
      "Botão de WhatsApp com mensagem inicial",
      "E-mail clicável",
      "Redes sociais, quando existirem",
    ],
  },
];
