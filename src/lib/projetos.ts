/** Imagem de capa de um projeto, com as dimensões reais para reservar espaço no layout. */
export interface ProjetoImagem {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** Projeto exibido na seção "Meu trabalho". Cadastre aqui apenas trabalhos reais. */
export interface Projeto {
  /** Identificador único e estável, usado como chave de lista. */
  slug: string;
  nome: string;
  /** Segmento do cliente, por exemplo "Clínica odontológica". */
  segmento: string;
  descricao: string;
  problema: string;
  solucao: string;
  /** Preencha somente quando existir um resultado real e verificável. */
  resultado?: string;
  imagem?: ProjetoImagem;
  /** Endereço do projeto publicado. Sem ele, o botão "Ver projeto" não aparece. */
  url?: string;
}

/**
 * Lista de projetos do portfólio.
 *
 * Para adicionar um projeto, inclua um objeto novo neste array. A seção da página
 * inicial passa a exibir os cartões automaticamente e deixa de mostrar o estado vazio.
 */
export const projetos: Projeto[] = [];
