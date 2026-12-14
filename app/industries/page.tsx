import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { industriesPage, otherIndustries, topIndustries } from "@/content/industries";
import { consultation } from "@/content/site";

export const metadata = pageMetadata("/industries");

export default function IndustriesPage() {
  return (
    <>
      <JsonLd path="/industries" />
      <PageIntro heading={industriesPage.heading} text={industriesPage.text} />

      <section className="wrap grid gap-12 pb-16 md:grid-cols-3 md:gap-8 lg:pb-24">
        {topIndustries.map((ind) => (
          <article key={ind.id} id={ind.id} className="scroll-mt-[72px]">
            {/* Photo slot, 4:3 (docs/Design.md). Placeholder until real photos arrive. */}
            <div className="flex aspect-[4/3] items-center justify-center rounded-[20px] bg-line text-sm">{ind.pagePhotoLabel}</div>
            <h2 className="mt-6 text-2xl lg:text-[28px]">{ind.name}</h2>
            <p className="mt-4 text-base">{ind.description}</p>
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-base text-ink">
              {ind.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Link
              href={`${consultation.href}?industry=${ind.id}`}
              className="mt-6 inline-block text-base font-semibold text-ember underline underline-offset-2"
            >
              {industriesPage.ctaLabel}
              <span className="sr-only">: {ind.name}</span>
            </Link>
          </article>
        ))}
      </section>

      <section className="bg-mist py-16 lg:py-24">
        <div className="wrap">
          <h2>{industriesPage.othersHeading}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {otherIndustries.map((ind) => (
              <article key={ind.id} id={ind.id} className="scroll-mt-[72px] rounded-[20px] bg-paper p-7">
                <h3 className="text-xl lg:text-[22px]">{ind.name}</h3>
                <p className="mt-3 text-base">{ind.description}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-base text-ink">
                  {ind.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <Link
                  href={`${consultation.href}?industry=${ind.id}`}
                  className="mt-5 inline-block text-base font-semibold text-ember underline underline-offset-2"
                >
                  {industriesPage.ctaLabel}
                  <span className="sr-only">: {ind.name}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
