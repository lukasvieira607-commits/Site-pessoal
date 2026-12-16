import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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

const inputClass =
  "mt-2 w-full rounded-lg border border-input bg-obsidian/60 px-4 py-3 text-[15px] text-bone placeholder:text-steel transition-colors focus:border-signal focus:outline-none focus:ring-2 focus:ring-signal/25";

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
      title="Solicite um orçamento de site"
      intro="Preencha o que puder e envie a conversa direto pelo WhatsApp ou por e-mail. Nada é armazenado neste site: o formulário apenas monta a mensagem para você"
    >
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <form
          className="card-surface md:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappLink(mensagem), "_blank", "noopener");
          }}
        >
          {campos.map((c) => (
            <div key={c.id} className="mb-5">
              <label htmlFor={c.id} className="text-sm font-medium text-silver">
                {c.label}
                {c.required && <span className="text-signal"> *</span>}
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

          <div className="mb-6">
            <label htmlFor="necessidade" className="text-sm font-medium text-silver">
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
              Solicitar orçamento no WhatsApp
            </button>
            <a href={mailto} className="btn-base btn-quiet">
              Enviar por e-mail
            </a>
          </div>
        </form>

        <aside className="space-y-4 text-base text-mist">
          <h2 className="text-2xl text-paper">Contato direto</h2>
          <p>
            <a href={whatsappLink()} rel="noopener" className="text-signal hover:underline">
              WhatsApp: {site.whatsapp}
            </a>
          </p>
          <p>
            <a href={`mailto:${site.email}`} className="text-signal hover:underline">
              {site.email}
            </a>
          </p>
          <p className="text-sm text-ash">Atendemos clientes em nível nacional.</p>
        </aside>
      </div>
    </Section>
  );
}
