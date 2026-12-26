import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { Button } from "@/components/Button";
import { consultation, whatsapp } from "@/content/site";
import { featured, feedback, splitmateMockup, testimonials, workHero, type Testimonial } from "@/content/work";
import { visibleTestimonials } from "@/lib/testimonials";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata = pageMetadata("/work");

const eyebrowClass = "text-[13px] leading-[1.2] font-semibold tracking-[0.12em] uppercase";

export default function WorkPage() {
  const quotes = visibleTestimonials(testimonials);
  return (
    <>
      <JsonLd path="/work" />
      <Hero />
      <Featured />
      {quotes.length > 0 && <Feedback quotes={quotes} />}
    </>
  );
}

// Same layout and type scale as PageIntro, plus a tag, buttons and a note.
function Hero() {
  return (
    <section className="wrap py-14 lg:py-20">
      <p className={`${eyebrowClass} text-ember`}>{workHero.tag}</p>
      <h1 className="mt-4 max-w-[900px]">{workHero.heading}</h1>
      <p className="mt-6 max-w-[620px] lg:text-xl">{workHero.text}</p>
      <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button href={consultation.href}>{consultation.label}</Button>
        <Button href={whatsappHref} variant="secondary" external>
          {whatsapp.label}
        </Button>
      </div>
      <p className="mt-6 max-w-[620px] text-sm">{workHero.note}</p>
    </section>
  );
}

function Featured() {
  const { ask, visit } = featured;
  return (
    <section className="bg-mist py-16 lg:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className={`${eyebrowClass} text-ember`}>{featured.tag}</p>
          <p className="text-sm">{featured.counter}</p>
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="rounded-[28px] border border-line bg-paper px-4 py-10 sm:px-10 lg:py-14">
            <p className="sr-only">{splitmateMockup.label}</p>
            <SplitmateMockup />
          </div>

          <div>
            <h2>{featured.title}</h2>
            <p className="mt-3 text-xl font-semibold text-ink">{featured.tagline}</p>
            <p className="mt-4 text-base lg:text-lg">{featured.description}</p>
            <ul className="mt-8 border-t border-line">
              {featured.highlights.map((h) => (
                <li key={h.title} className="flex gap-3 border-b border-line py-4 text-base">
                  <span aria-hidden="true" className="mt-[0.45em] size-3 shrink-0 rounded-full bg-signal" />
                  <span>
                    <strong className="font-semibold text-ink">{h.title}</strong> {h.text}
                  </span>
                </li>
              ))}
            </ul>
            <ul aria-label={featured.tagsLabel} className="mt-6 flex flex-wrap gap-2">
              {featured.tags.map((t) => (
                <li key={t} className="rounded-full border border-line bg-paper px-4 py-1.5 text-sm font-medium text-ink">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-[20px] border border-line bg-paper p-6">
              <h3>{ask.heading}</h3>
              <p className="mt-2 text-base">{ask.text}</p>
              <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button href={ask.href}>{consultation.label}</Button>
                {visit.url.startsWith("https://") && (
                  <Button href={visit.url} variant="secondary" external>
                    {visit.label}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Drawn in code, like the Home page phone. Hidden from screen readers; the panel carries its label.
function SplitmateMockup() {
  const m = splitmateMockup;
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[44px] border-[14px] border-ink bg-mist text-[13px] leading-snug text-ink">
      <p className="border-b border-line bg-paper px-4 py-4 text-[15px] font-semibold">{m.group}</p>
      <div className="flex flex-col gap-3 px-3 pt-4 pb-8">
        <div className="rounded-2xl bg-ink p-4 text-white">
          <p>{m.summaryLabel}</p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <span className="text-2xl font-bold">{m.summaryAmount}</span>
            <span className="rounded-full bg-signal px-4 py-1.5 font-semibold text-ink">{m.settle}</span>
          </div>
        </div>
        {m.rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-3 py-3">
            <span>{r.label}</span>
            <span className={`font-semibold ${r.owed ? "" : "text-ember"}`}>{r.amount}</span>
          </div>
        ))}
        <div className="flex flex-wrap gap-1 pt-1 sm:gap-1.5">
          {m.splitOptions.map((o, i) => (
            <span key={o} className={`rounded-full border px-2.5 py-1 sm:px-3 ${i === 0 ? "border-ink bg-ink text-white" : "border-line bg-paper"}`}>
              {o}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Feedback({ quotes }: { quotes: Testimonial[] }) {
  return (
    <section className="bg-ink py-16 text-white/75 lg:py-24">
      <div className="wrap">
        <p className={`${eyebrowClass} text-signal`}>{feedback.eyebrow}</p>
        <h2 className="mt-4 text-white">{feedback.heading}</h2>
        <p className="mt-4 max-w-[620px] text-base lg:text-lg">{feedback.intro}</p>
        <p className="mt-6 text-sm lg:[@media(hover:hover)]:hidden">{feedback.swipeHint}</p>
      </div>
      {/* A swipe list by default; `marquee:` (app/globals.css) turns it into the moving row. */}
      <div className="mt-8 snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 lg:mt-12 marquee:overflow-x-clip marquee:px-0">
        <div data-testid="feedback-track" className="marquee-track flex w-max">
          <FeedbackCards quotes={quotes} />
          <FeedbackCards quotes={quotes} duplicate />
        </div>
      </div>
    </section>
  );
}

// Each copy is at least a screen wide, so the loop has no hole even with one or two quotes.
function FeedbackCards({ quotes, duplicate }: { quotes: Testimonial[]; duplicate?: boolean }) {
  const { closing } = feedback;
  const card = "flex w-[290px] shrink-0 snap-start flex-col rounded-[20px] p-6 lg:w-[360px] lg:p-8";
  return (
    <ul aria-hidden={duplicate} className={`gap-5 marquee:min-w-screen marquee:justify-around marquee:pr-5 ${duplicate ? "hidden marquee:flex" : "flex"}`}>
      {quotes.map((t) => (
        <li key={t.quote} className={`${card} border border-white/18`}>
          <div className="flex items-start justify-between">
            <span aria-hidden="true" className="h-8 text-6xl leading-none font-bold text-signal">
              “
            </span>
            {t.isSample && <span className="rounded-full border border-white/18 px-3 py-1 text-xs">{feedback.sampleLabel}</span>}
          </div>
          <figure className="mt-5 flex flex-1 flex-col">
            <blockquote className="flex-1 text-base text-white lg:text-lg">{t.quote}</blockquote>
            <figcaption className="mt-6 border-t border-white/18 pt-4 text-sm">
              <span className="block font-semibold text-white">{t.name}</span>
              {t.business}
            </figcaption>
          </figure>
        </li>
      ))}
      {/* Ink focus ring: the default Signal Orange ring would vanish on the orange card. */}
      <li className={`${card} justify-between gap-8 bg-signal text-ink [&_:focus-visible]:outline-ink`}>
        <div>
          <h3>{closing.heading}</h3>
          <p className="mt-3 text-sm font-medium">{closing.text}</p>
        </div>
        <Button href={closing.cta.href} variant="dark" className="self-start" tabIndex={duplicate ? -1 : undefined}>
          {closing.cta.label}
        </Button>
      </li>
    </ul>
  );
}
