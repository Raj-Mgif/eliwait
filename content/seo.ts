import { business } from "./site";

// Search titles (under 60 characters) and descriptions (under 155), one per page. tests/seo.test.ts checks
// the lengths, counting the placeholder city as 11 characters. lastModified feeds the sitemap: update it
// when a page's content changes.
const city = business.city;

export const seo = {
  "/": {
    name: "Home",
    title: `WhatsApp & Business Automation in ${city} | ELIWAIT`,
    description: `WhatsApp automation, online booking, websites and local SEO for small businesses in ${city}. Book a free consultation, no obligation.`,
    lastModified: "2026-12-14",
  },
  "/solutions": {
    name: "Solutions",
    title: "WhatsApp Chatbot, Booking System & Websites | ELIWAIT",
    description: `WhatsApp chatbots, appointment booking systems, website development and local SEO services for small businesses in ${city}.`,
    lastModified: "2026-12-14",
  },
  "/industries": {
    name: "Industries",
    title: "Salon, Dental & Restaurant Booking Systems | ELIWAIT",
    description:
      "Salon booking systems, dental clinic appointment software and restaurant reservation systems with WhatsApp replies. Also for gyms and shops.",
    lastModified: "2026-12-14",
  },
  "/about": {
    name: "About",
    title: `About ELIWAIT Technologies, ${city}`,
    description: `ELIWAIT Technologies builds simple, affordable technology for small and medium-sized businesses in ${city}, India.`,
    lastModified: "2026-12-14",
  },
  "/contact": {
    name: "Contact",
    title: `Free Consultation: Business Automation in ${city}`,
    description: `Book a free consultation on business automation in ${city}. Tell us how you take bookings today and we'll reply on WhatsApp.`,
    lastModified: "2026-12-14",
  },
  "/privacy": {
    name: "Privacy Policy",
    title: "Privacy Policy | ELIWAIT Technologies",
    description: "How ELIWAIT Technologies uses the details you send through the consultation form and WhatsApp.",
    lastModified: "2026-12-14",
  },
  "/terms": {
    name: "Terms of Use",
    title: "Terms of Use | ELIWAIT Technologies",
    description: "Terms of use for the ELIWAIT Technologies website.",
    lastModified: "2026-12-14",
  },
} as const;

export type PagePath = keyof typeof seo;
