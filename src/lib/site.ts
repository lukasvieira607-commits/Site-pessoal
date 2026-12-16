// Dados da marca.
export const site = {
  nome: "José Lucas",
  marca: "JL Studio Web",
  abrangencia: "A nível nacional",
  pais: "Brasil",
  atuacao: "Criação de sites profissionais",
  descricao:
    "Crio sites profissionais que ajudam negócios a transmitir confiança, apresentar seus serviços e transformar presença digital em novas oportunidades",
  whatsapp: "82 98211-6229",
  whatsappNumero: "5582982116229",
  email: "lukasvieira607@gmail.com",
  dominio: "pixel-craft-pro-73.lovable.app",
} as const;

export const whatsappMessage =
  "Olá, tudo bem? Conheci seu trabalho pelo site e queria conversar sobre a criação de um site para o meu negócio";

export function whatsappLink(message: string = whatsappMessage) {
  return `https://wa.me/${site.whatsappNumero}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/servicos", label: "Serviços" },
  { to: "/para-negocios", label: "Para negócios" },
  { to: "/por-que-ter-um-site", label: "Por que ter um site" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;
