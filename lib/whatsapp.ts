import { whatsapp } from "@/content/site";

// Click-to-chat link (docs/Integration.md). The number is digits only, with the country code.
export const whatsappHref = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || whatsapp.number}?text=${encodeURIComponent(whatsapp.prefill)}`;
