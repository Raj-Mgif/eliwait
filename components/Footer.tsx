import Link from "next/link";
import { contact, footer, nav, socialProfiles } from "@/content/site";
import { Logo } from "./Logo";

// Set at build time; a static site picks up the new year on its next deploy.
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr] lg:py-16">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-[340px] text-base text-white/80">{footer.tagline}</p>
        </div>
        <ul className="flex flex-col gap-2 text-base">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex flex-col gap-2 text-base text-white/80">
          <li>WhatsApp: {contact.whatsappDisplay}</li>
          <li>Email: {contact.email}</li>
          <li>{contact.location}</li>
          {socialProfiles.map((p) => (
            <li key={p.href}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                {p.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-white/15">
        {/* Extra bottom space on phones so the floating WhatsApp button doesn't cover the legal links. */}
        <div className="wrap flex flex-wrap gap-x-6 gap-y-2 pt-6 pb-24 text-sm text-white/80 sm:pb-6">
          <p>
            © <CurrentYear /> {footer.company}
          </p>
          {footer.legal.map((item) => (
            <Link key={item.href} href={item.href} className="underline underline-offset-2 hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
