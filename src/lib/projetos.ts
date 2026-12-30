/** Imagem de capa de um projeto, com as dimensões reais para reservar espaço no layout. */
export interface ProjetoImagem {
  /** Caminho da imagem dentro da pasta `public`, por exemplo "/projetos/minha-capa.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Projeto exibido na página inicial: nas telinhas que giram no topo e na seção "Meu trabalho". */
export interface Projeto {
  /** Identificador único e estável, usado como chave de lista. */
  slug: string;
  nome: string;
  /** Nome curto, usado na etiqueta da telinha. Se faltar, usa o nome completo. */
  nomeCurto?: string;
  /** Segmento do cliente, por exemplo "Clínica odontológica". */
  segmento: string;
  descricao: string;
  /** Situação do negócio antes do site. Preencha só com o que for verdade. */
  problema?: string;
  /** O que foi feito para resolver. */
  solucao?: string;
  /** Lista curta do que o site tem, em frases curtas. */
  entregas?: string[];
  /** Preencha somente quando existir um resultado real e verificável. */
  resultado?: string;
  /** Print da página inicial do site. Sem ele, o projeto não aparece nas telinhas. */
  imagem?: ProjetoImagem;
  /** Endereço do projeto publicado. Sem ele, o botão de visitar não aparece. */
  url?: string;
}

/**
 * Lista de projetos do portfólio.
 *
 * Para adicionar um projeto, é como colocar uma foto em um álbum:
 * 1) guarde o print do site em `public/projetos/` (de preferência 1280x704, em .webp);
 * 2) copie um bloco abaixo e troque os textos.
 * A telinha no topo e o cartão na seção "Meu trabalho" aparecem sozinhos.
 */
export const projetos: Projeto[] = [
  {
    slug: "restaurante-deus-fiel",
    nome: "Restaurante e Hotel Deus é Fiel",
    nomeCurto: "Deus é Fiel",
    segmento: "Restaurante e hotel",
    descricao:
      "Site de um restaurante e hotel de Caetés, em Pernambuco, com cardápio completo por categoria, hospedagem, localização e reserva pelo WhatsApp.",
    solucao:
      "Cardápio, hospedagem, endereço e contato ficam no mesmo site. O cliente vê o que tem para comer, descobre como chegar e chama no WhatsApp para reservar.",
    entregas: [
      "Oito páginas, cada uma com endereço próprio",
      "Cardápio em abas, de café da manhã a sobremesas",
      "Localização com link direto para o Google Maps",
      "Perguntas frequentes com dados estruturados para o Google",
      "Botão de WhatsApp para reservas em todas as páginas",
    ],
    imagem: {
      src: "/projetos/restaurante-deus-fiel.webp",
      alt: "Página inicial do site do Restaurante e Hotel Deus é Fiel, com salão de restaurante ao fundo e o título O sabor que você procura está em Caetés",
      width: 1280,
      height: 704,
    },
    url: "https://restaurante-deus-fiel.vercel.app",
  },
];
