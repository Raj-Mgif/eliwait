import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { consultation, notFound } from "@/content/site";

// Next.js sends this with a 404 status and a noindex tag (docs/Feature.md F13).
export const metadata: Metadata = { title: notFound.title };

export default function NotFound() {
  return (
    <section className="wrap py-20 lg:py-28">
      <h1>{notFound.title}</h1>
      <p className="mt-6 max-w-[540px] lg:text-xl">{notFound.text}</p>
      <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
        <Button href={notFound.home.href} variant="secondary">
          {notFound.home.label}
        </Button>
        <Button href={consultation.href}>{consultation.label}</Button>
      </div>
    </section>
  );
}
