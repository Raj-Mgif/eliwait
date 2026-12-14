// Page heading and lead paragraph at the top of Solutions, Industries and About.
export function PageIntro({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="wrap py-14 lg:py-20">
      <h1 className="max-w-[900px]">{heading}</h1>
      <p className="mt-6 max-w-[620px] lg:text-xl">{text}</p>
    </section>
  );
}
