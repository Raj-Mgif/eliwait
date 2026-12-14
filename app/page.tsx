import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Button } from "@/components/Button";
import { hero, howItWorks, industriesSection, mockup, problemsSection, servicesSection, whyEliwait } from "@/content/home";
import { topIndustries } from "@/content/industries";
import { problems } from "@/content/problems";
import { services } from "@/content/services";
import { consultation, whatsapp } from "@/content/site";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <JsonLd path="/" />
      <Hero />
      <Problems />
      <Services />
      <Industries />
      <HowItWorks />
      <WhyEliwait />
    </>
  );
}

function Hero() {
  return (
    <section className="wrap grid items-center gap-14 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
      <div>
        <h1 className="max-w-[620px]">{hero.heading}</h1>
        <p className="mt-6 max-w-[540px]">{hero.text}</p>
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button href={consultation.href}>{consultation.label}</Button>
          <Button href={whatsappHref} variant="secondary" external>
            {whatsapp.label}
          </Button>
        </div>
        <p className="mt-6 text-sm">{hero.note}</p>
      </div>
      <PhoneMockup />
    </section>
  );
}

// Drawn in code, not an image (docs/Design.md imagery). Read as one image by screen readers.
function PhoneMockup() {
  return (
    <div role="img" aria-label={mockup.label} className="relative mx-auto w-full max-w-[340px] pb-8">
      <div className="overflow-hidden rounded-[44px] border-[14px] border-ink bg-mist">
        <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-ink text-lg font-bold text-white">e</span>
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold text-ink">{mockup.business}</span>
            <span className="block text-xs">{mockup.subtitle}</span>
          </span>
        </div>
        <div className="flex flex-col gap-3 px-3 pt-4 pb-10 text-[13px] leading-snug text-ink">
          {mockup.messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] rounded-2xl px-3 py-2 ${m.from === "customer" ? "ml-auto bg-peach" : "border border-line bg-paper"}`}
            >
              {m.text}
              <span className="mt-1 block text-right text-[10px] text-graphite">{m.time}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-baseline gap-2 rounded-full border-4 border-paper bg-signal px-6 py-2.5 whitespace-nowrap text-ink">
        <span className="text-2xl font-bold">{mockup.badgeValue}</span>
        <span className="text-sm">{mockup.badgeText}</span>
      </div>
    </div>
  );
}

function Problems() {
  return (
    <section className="bg-mist py-16 lg:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="max-w-[600px]">{problemsSection.heading}</h2>
          <p className="max-w-[480px] text-base lg:justify-self-end">{problemsSection.intro}</p>
        </div>
        <ul className="mt-12 border-t border-line">
          {problems.map((p) => (
            <li key={p.problem} className="grid gap-2 border-b border-line py-5 text-base lg:grid-cols-2 lg:gap-6">
              <span className="line-through decoration-graphite/60">{p.problem}</span>
              <span className="flex gap-3 font-semibold text-ink">
                <span aria-hidden="true" className="mt-[0.45em] size-3 shrink-0 rounded-full bg-signal" />
                {p.solution}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="wrap py-16 lg:py-28">
      <h2 className="max-w-[560px]">{servicesSection.heading}</h2>
      <div className="mt-10 grid gap-4 rounded-[28px] bg-mist p-3 sm:p-5 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {services.map((s) => (
          <article key={s.id} className="rounded-[20px] bg-paper p-6 lg:p-8">
            <h3>{s.title}</h3>
            <p className="mt-3 text-base">{s.summary}</p>
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-[15px] text-ink">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Link href={`/solutions#${s.id}`} className="mt-6 inline-block text-base font-semibold text-ember underline underline-offset-2">
              {servicesSection.linkLabel}
              <span className="sr-only">: {s.title}</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="wrap pb-16 lg:pb-28">
      <h2 className="max-w-[760px]">{industriesSection.heading}</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-7">
        {topIndustries.map((ind) => (
          <article key={ind.id}>
            {/* Photo slot, 4:3 (docs/Design.md). Placeholder until real photos arrive. */}
            <div className="flex aspect-[4/3] items-center justify-center rounded-[20px] bg-line text-sm">{ind.photoLabel}</div>
            <h3 className="mt-5 text-xl lg:text-xl">{ind.name}</h3>
            <p className="mt-2 text-base">{ind.summary}</p>
            <Link href={`/industries#${ind.id}`} className="mt-4 inline-block text-base font-semibold text-ember underline underline-offset-2">
              {industriesSection.linkLabel}
              <span className="sr-only">: {ind.name}</span>
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-10 text-base">
        {industriesSection.more}{" "}
        <Link href={industriesSection.moreLink.href} className="font-semibold text-ember underline underline-offset-2">
          {industriesSection.moreLink.label}
        </Link>
      </p>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-ink py-16 text-white/75 lg:py-24">
      <div className="wrap">
        <h2 className="text-white">{howItWorks.heading}</h2>
        <ol className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
          {howItWorks.steps.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true" className="block text-6xl leading-none font-bold text-signal">
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl text-white lg:text-xl">{step.title}</h3>
              <p className="mt-3 text-base">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhyEliwait() {
  return (
    <section className="wrap pt-16 lg:pt-24">
      <h2>{whyEliwait.heading}</h2>
      <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {whyEliwait.points.map((p) => (
          <li key={p.title} className="border-t-[3px] border-ink pt-6">
            <h3 className="text-xl lg:text-xl">{p.title}</h3>
            <p className="mt-2 text-base">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
