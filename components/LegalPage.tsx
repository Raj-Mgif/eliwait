// Narrow single-column layout for Privacy and Terms.
export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; text: string }[];
}) {
  return (
    <article className="wrap max-w-[824px] pt-14 lg:pt-20">
      <h1 className="text-[40px] lg:text-[56px]">{title}</h1>
      <p className="mt-3 text-sm">{updated}</p>
      {sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="text-xl lg:text-2xl">{s.heading}</h2>
          <p className="mt-3 text-base lg:text-lg">{s.text}</p>
        </section>
      ))}
    </article>
  );
}
