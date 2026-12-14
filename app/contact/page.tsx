import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { Button } from "@/components/Button";
import { ContactForm, PreselectedContactForm } from "@/components/ContactForm";
import { contactPage } from "@/content/contact";
import { faq } from "@/content/faq";
import { contact, whatsapp } from "@/content/site";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd path="/contact" />
      <section className="bg-mist py-14 lg:py-20">
        <div className="wrap">
          <h1>{contactPage.heading}</h1>
          <p className="mt-6 max-w-[660px] lg:text-xl">{contactPage.text}</p>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.8fr_1fr]">
            <div className="relative rounded-[24px] bg-paper p-6 sm:p-9">
              {/* The static page shows the plain form; the URL's preselect fills in once it's read. */}
              <Suspense fallback={<ContactForm />}>
                <PreselectedContactForm />
              </Suspense>
            </div>

            <aside className="flex flex-col gap-6">
              <div className="rounded-[24px] bg-ink p-8 text-white/80">
                <h2 className="text-2xl text-white lg:text-2xl">{contactPage.whatsappCard.heading}</h2>
                <p className="mt-3 text-base">{contactPage.whatsappCard.text}</p>
                <Button href={whatsappHref} external className="mt-6">
                  {whatsapp.label}
                </Button>
              </div>
              <ul className="space-y-2 px-2 text-base text-ink">
                <li>
                  <strong>{contactPage.details.whatsapp}</strong> {contact.whatsappDisplay}
                </li>
                <li>
                  <strong>{contactPage.details.email}</strong>{" "}
                  <a href={`mailto:${contact.email}`} className="underline-offset-2 hover:underline">
                    {contact.email}
                  </a>
                </li>
                <li>
                  <strong>{contactPage.details.location}</strong> {contact.location}
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="wrap max-w-[924px] pt-16 lg:pt-24">
        <h2>{contactPage.faqHeading}</h2>
        <div className="mt-8 border-t border-line">
          {faq.map((item) => (
            <details key={item.question} className="border-b border-line py-5">
              <summary className="cursor-pointer text-lg font-semibold text-ink">{item.question}</summary>
              <p className="mt-3 text-base">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
