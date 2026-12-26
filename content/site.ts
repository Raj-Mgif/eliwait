import { showWorkPage } from "./work";

// Site-wide copy: navigation, contact details, CTA band, footer.
// Bracketed values are placeholders until the real details are confirmed (docs/Plan.md open items).

export const nav = [
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  ...(showWorkPage ? [{ label: "Our work", href: "/work" }] : []),
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const consultation = { label: "Get a free quote", href: "/contact" };

export const whatsapp = {
  label: "Chat on WhatsApp",
  floatingLabel: "Chat on WhatsApp",
  prefill: "Hi ELIWAIT, I'd like a free quote",
};

// Name, phone and city: written once, used by the footer, Contact page and structured data, so they
// always match the Google Business Profile. Write the phone the way the profile shows it (+91 98765 43210).
export const business = { name: "ELIWAIT Technologies", city: "[YOUR CITY]", country: "India" };

export const contact = {
  whatsappDisplay: "[YOUR NUMBER]",
  email: "[YOUR EMAIL]",
  location: `${business.city}, ${business.country}`,
};

// Full URLs of social profiles (Instagram, Facebook, LinkedIn). Empty until they exist; used for sameAs.
export const socialProfiles: string[] = [];

export const notFound = {
  title: "Page not found",
  text: "This page doesn't exist or has moved.",
  home: { label: "Go to the home page", href: "/" },
};

export const ctaBand = {
  heading: "Tell us what you need. We won't keep you waiting.",
  text: "Get a free quote for your website, app, software, marketing or automation. We reply on WhatsApp.",
};

export const footer = {
  tagline: "Websites, mobile apps, custom software, digital marketing and automation for growing businesses.",
  company: "ELIWAIT Technologies", // same as business.name
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export const ui = {
  skipLink: "Skip to content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNav: "Main",
  logoAlt: "ELIWAIT Technologies home",
};
