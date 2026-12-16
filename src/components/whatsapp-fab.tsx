import { whatsappLink } from "@/lib/site";

/** Botão flutuante que abre uma conversa no WhatsApp com a mensagem inicial padrão. */
export function WhatsappFab() {
  return (
    <a
      href={whatsappLink()}
      rel="noopener"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-xl border border-signal/40 bg-carbon/90 px-4 py-3 text-sm font-semibold text-bone shadow-[0_10px_40px_-12px_color-mix(in_oklab,var(--color-signal)_60%,transparent)] backdrop-blur transition-colors hover:border-signal hover:text-paper"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-signal">
        <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm5.8 14.06c-.24.68-1.4 1.32-1.94 1.36-.5.06-1.12.08-1.8-.12-.42-.12-.96-.3-1.66-.6-2.92-1.26-4.82-4.2-4.96-4.4-.14-.2-1.18-1.56-1.18-2.98 0-1.42.74-2.12 1-2.4.26-.28.58-.36.78-.36.2 0 .38 0 .56.02.18 0 .42-.08.66.5.24.58.82 2 .9 2.14.08.14.12.32.02.52-.1.2-.14.32-.28.5-.14.18-.3.4-.42.52-.14.14-.28.3-.12.58.16.28.72 1.18 1.54 1.92 1.06.94 1.94 1.24 2.22 1.38.28.14.44.12.6-.08.16-.2.7-.8.88-1.08.18-.28.36-.24.6-.14.24.1 1.54.72 1.8.86.26.14.44.2.5.32.06.12.06.68-.18 1.36Z" />
      </svg>
      WhatsApp
    </a>
  );
}
