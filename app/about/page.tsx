import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/PageIntro";
import { aboutPage } from "@/content/about";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  const { story, mission, vision, howWeWork, team } = aboutPage;
  return (
    <>
      <JsonLd path="/about" />
      <PageIntro heading={aboutPage.heading} text={aboutPage.text} />

      <section className="bg-mist py-16 lg:py-20">
        <div className="wrap grid gap-6 lg:grid-cols-2 lg:gap-14">
          <h2>{story.heading}</h2>
          <div className="space-y-4 text-base lg:text-lg">
            {story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-16 md:grid-cols-2 md:gap-10 lg:py-24">
        {[
          { ...mission, border: "border-ink" },
          { ...vision, border: "border-signal" },
        ].map((item) => (
          <div key={item.heading} className={`border-t-[3px] pt-7 ${item.border}`}>
            <h2 className="text-2xl lg:text-[28px]">{item.heading}</h2>
            <p className="mt-4 text-base">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-ink py-16 text-white/75 lg:py-24">
        <div className="wrap">
          <h2 className="text-white">{howWeWork.heading}</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {howWeWork.points.map((p) => (
              <li key={p.title}>
                <h3 className="text-xl text-signal lg:text-[22px]">{p.title}</h3>
                <p className="mt-3 text-base">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pt-16 lg:pt-24">
        <h2>{team.heading}</h2>
        <ul className="mt-10 grid gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-7">
          {team.members.map((m, i) => (
            <li key={i}>
              {/* Photo slot, 1:1 (docs/Design.md). Placeholder until real photos arrive. */}
              <div className="flex aspect-square items-center justify-center rounded-[20px] bg-line text-sm">{team.photoLabel}</div>
              <h3 className="mt-5 text-lg lg:text-lg">{m.name}</h3>
              <p className="mt-1 text-base">{m.role}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
