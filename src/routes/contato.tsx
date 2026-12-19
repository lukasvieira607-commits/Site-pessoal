import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { site, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: `Solicite um Orçamento de Site | ${site.marca}` },
      {
        name: "description",
        content:
          "Solicite um orçamento de criação de site. Conte sobre o seu negócio e o que você precisa: a conversa continua diretamente pelo WhatsApp ou por e-mail.",
      },
      { property: "og:title", content: `Solicite um Orçamento de Site | ${site.marca}` },
      {
        property: "og:description",
        content: "Peça um orçamento de criação de site para o seu negócio.",
      },
      { property: "og:url", content: "https://pixel-craft-pro-73.lovable.app/contato" },
    ],
    links: [{ rel: "canonical", href: "https://pixel-craft-pro-73.lovable.app/contato" }],
  }),
  component: Contato,
});

const campos = [
  { id: "nome", label: "Nome", type: "text", required: true },
  { id: "empresa", label: "Empresa", type: "text", required: false },
  { id: "whatsapp", label: "WhatsApp", type: "tel", required: false },
  { id: "email", label: "E-mail", type: "email", required: false },
  { id: "tipo", label: "Tipo de negócio", type: "text", required: false },
] as const;

/** Classes comuns de campos de texto: borda fina, fundo de papel claro e foco em terracota. */
const inputClass =
  "mt-2 w-full rounded-xl border border-ink/25 bg-linen px-4 py-3.5 text-base text-ink placeholder:text-stone transition-colors focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/25";

/** Página de contato: formulário que monta a mensagem e envia por WhatsApp ou e-mail. */
function Contato() {
  const [form, setForm] = useState<Record<string, string>>({});

  const set = (id: string) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [id]: e.target.value }));

  const mensagem = [
    "Olá, tudo bem? Queria um orçamento para a criação de um site",
    form["nome"] && `Nome: ${form["nome"]}`,
    form["empresa"] && `Empresa: ${form["empresa"]}`,
    form["whatsapp"] && `WhatsApp: ${form["whatsapp"]}`,
    form["email"] && `E-mail: ${form["email"]}`,
    form["tipo"] && `Tipo de negócio: ${form["tipo"]}`,
    form["necessidade"] && `Preciso de: ${form["necessidade"]}`,
  ]
    .filter(Boolean)
    .join("\n");

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    "Orçamento de criação de site",
  )}&body=${encodeURIComponent(mensagem)}`;

  return (
    <Section
      titleAs="h1"
      eyebrow="Contato"
      title={
        <>
          Peça um <em>orçamento</em>
        </>
      }
      intro="Preencha o que souber e envie pelo WhatsApp ou por e-mail. O formulário só monta a mensagem. Nada fica salvo neste site."
    >
      <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <form
            className="paper-card md:p-10"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappLink(mensagem), "_blank", "noopener");
            }}
          >
            {campos.map((c) => (
              <div key={c.id} className="mb-5">
                <label htmlFor={c.id} className="text-sm font-medium text-ink">
                  {c.label}
                  {c.required && <span className="text-clay"> *</span>}
                </label>
                <input
                  id={c.id}
                  name={c.id}
                  type={c.type}
                  required={c.required}
                  value={form[c.id] ?? ""}
                  onChange={set(c.id)}
                  className={inputClass}
                />
              </div>
            ))}
            <div className="mb-7">
              <label htmlFor="necessidade" className="text-sm font-medium text-ink">
                O que você precisa?
              </label>
              <textarea
                id="necessidade"
                name="necessidade"
                rows={4}
                value={form["necessidade"] ?? ""}
                onChange={set("necessidade")}
                className={inputClass}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="btn-base btn-primary">
                Enviar pelo WhatsApp
              </button>
              <a href={mailto} className="btn-base btn-ghost">
                Enviar por e-mail
              </a>
            </div>
          </form>
        </Reveal>

        <Reveal delay={120} className="lg:pt-6">
          <h2 className="text-4xl tracking-[-0.02em] text-ink">
            Se preferir, fale <em>direto</em>
          </h2>
          <ul className="mt-8 border-t border-ink/20">
            <li className="border-b border-ink/20 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">
                WhatsApp
              </p>
              <a
                href={whatsappLink()}
                rel="noopener"
                className="link-line mt-1 inline-block font-display text-2xl text-ink"
              >
                {site.whatsapp}
              </a>
            </li>
            <li className="border-b border-ink/20 py-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">E-mail</p>
              <a
                href={`mailto:${site.email}`}
                className="link-line mt-1 inline-block break-all font-display text-2xl text-ink"
              >
                {site.email}
              </a>
            </li>
          </ul>
          <p className="mt-6 text-sm text-stone">Atendo clientes em todo o Brasil.</p>
        </Reveal>
      </div>
    </Section>
  );
}
