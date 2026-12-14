import { whatsapp } from "@/content/site";
import { whatsappHref } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.floatingLabel}
      className="fixed right-5 bottom-5 z-30 flex size-14 items-center justify-center rounded-full bg-signal text-white shadow-lg hover:bg-ember"
    >
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.1L4 20z" />
      </svg>
    </a>
  );
}
