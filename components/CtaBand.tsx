import { consultation, ctaBand, whatsapp } from "@/content/site";
import { whatsappHref } from "@/lib/whatsapp";
import { Button } from "./Button";

export function CtaBand() {
  return (
    <section className="wrap py-16 lg:py-24">
      {/* Ink focus ring: the default Signal Orange ring would vanish on the orange band. */}
      <div className="flex flex-col gap-8 rounded-[28px] bg-signal p-8 text-ink lg:flex-row lg:items-center lg:justify-between lg:p-12 [&_:focus-visible]:outline-ink">
        <div className="max-w-[560px]">
          <h2>{ctaBand.heading}</h2>
          <p className="mt-3 text-base lg:text-lg">{ctaBand.text}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button href={consultation.href} variant="dark">
            {consultation.label}
          </Button>
          <Button href={whatsappHref} variant="secondary" external>
            {whatsapp.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
