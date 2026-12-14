import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageIntro } from "@/components/PageIntro";
import { services, solutionsPage } from "@/content/services";
import { consultation } from "@/content/site";

export const metadata: Metadata = { title: solutionsPage.title, description: solutionsPage.description };

export default function SolutionsPage() {
  return (
    <>
      <PageIntro heading={solutionsPage.heading} text={solutionsPage.text} />
      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          aria-labelledby={`${s.id}-heading`}
          className={`scroll-mt-[72px] py-16 lg:py-20 ${i % 2 === 0 ? "bg-mist" : ""}`}
        >
          <div className="wrap grid gap-10 lg:grid-cols-[1.45fr_1fr_1fr] lg:gap-14">
            <div>
              <h2 id={`${s.id}-heading`}>{s.title}</h2>
              <p className="mt-5 text-base lg:text-lg">{s.pageSummary}</p>
              <Button href={`${consultation.href}?service=${s.id}`} className="mt-8">
                {consultation.label}
              </Button>
            </div>
            <div>
              <h3 className="text-lg lg:text-lg">{solutionsPage.setupHeading}</h3>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-base text-ink">
                {s.pageBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg lg:text-lg">{solutionsPage.problemsHeading}</h3>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-base">
                {s.problems.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
