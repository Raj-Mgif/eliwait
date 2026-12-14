import { contact } from "./site";

// Privacy Policy and Terms. Drafts from the approved designs: have them reviewed by a lawyer before launch.

const updated = "Last updated: [DATE]. Draft: have this reviewed by a lawyer before publishing.";

export const privacy = {
  title: "Privacy Policy",
  description: "How ELIWAIT Technologies uses the details you send through the consultation form and WhatsApp.",
  updated,
  sections: [
    { heading: "Who we are", text: `ELIWAIT Technologies, ${contact.location}. Contact: ${contact.email}.` },
    {
      heading: "What we collect",
      text: "When you use the consultation form we collect your name, business name, phone number, email (if given), industry, the service you're interested in and your message. Our analytics count page visits without identifying you.",
    },
    {
      heading: "Why we collect it",
      text: "Only to reply to your request and discuss our services with you. We don't sell your data or use it for anything else.",
    },
    {
      heading: "Where it's stored",
      text: "Form submissions are stored securely with our database provider and emailed to our team.",
    },
    { heading: "How long we keep it", text: "Up to 24 months after your last contact with us, then we delete it." },
    {
      heading: "Your rights",
      text: `You can ask to see, correct or delete your data at any time by emailing ${contact.email}.`,
    },
    {
      heading: "WhatsApp",
      text: "If you message us on WhatsApp, WhatsApp's own privacy policy also applies to that chat.",
    },
  ],
};

export const terms = {
  title: "Terms of Use",
  description: "Terms of use for the ELIWAIT Technologies website.",
  updated,
  sections: [
    {
      heading: "Using this website",
      text: "This website gives information about ELIWAIT Technologies and its services. By using it, you agree to these terms.",
    },
    {
      heading: "Information on the site",
      text: "We keep the content accurate and up to date, but it is general information, not a quote or a contract. Prices and scope are agreed in writing for each project.",
    },
    {
      heading: "Logo and content",
      text: "The ELIWAIT name, logo and website content belong to ELIWAIT Technologies and may not be copied without permission.",
    },
    {
      heading: "Links to other sites",
      text: "We aren't responsible for the content of websites we link to, such as WhatsApp or Google.",
    },
    { heading: "Changes", text: "We may update these terms. The date at the top shows the latest version." },
    { heading: "Contact", text: `Questions about these terms: ${contact.email}.` },
  ],
};
