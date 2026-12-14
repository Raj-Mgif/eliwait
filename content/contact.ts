import { otherIndustries, topIndustries } from "./industries";

// Contact page and consultation form copy. Option values match docs/API.md.

export const contactPage = {
  heading: "Get a free quote",
  text: "Tell us about your business and what you need. We'll reply on WhatsApp with next steps and a written quote.",
  whatsappCard: {
    heading: "Prefer WhatsApp?",
    text: "Send us a message and we'll reply there.",
  },
  details: { whatsapp: "WhatsApp:", email: "Email:", location: "Location:" },
  faqHeading: "Questions",
};

export const form = {
  heading: "Tell us about your business",
  optional: "(optional)",
  choose: "Choose one",
  fields: {
    name: "Your name",
    businessName: "Business name",
    phone: "Phone (WhatsApp)",
    phonePlaceholder: "+91",
    email: "Email",
    industry: "Industry",
    service: "What do you need?",
    message: "Message",
    messagePlaceholder: "What would you like us to build or improve?",
    consent: "I agree to be contacted by ELIWAIT on WhatsApp, phone or email about my request.",
  },
  submit: "Get my free quote",
  sending: "Sending…",
  success: "Thanks, we'll reply on WhatsApp within one working day.",
  error: "We couldn't send your request. Please try again, or message us on WhatsApp.",
  errors: {
    name: "Enter your name (2 to 80 characters)",
    businessName: "Enter your business name (2 to 120 characters)",
    phone: "Enter a valid phone number",
    email: "Enter a valid email, or leave it empty",
    industry: "Choose your industry",
    service: "Choose what you need",
    message: "Keep your message under 1000 characters",
    consent: "Tick the box so we can contact you",
  },
  industries: [...topIndustries, ...otherIndustries].map((i) => ({ value: i.id, label: i.name })),
  // Written out, not imported from content/services.ts: that file's page copy would ship to the browser with
  // the form. tests/validation.test.ts checks these match the services.
  services: [
    { value: "website", label: "Website development" },
    { value: "mobile-apps", label: "Mobile app development" },
    { value: "custom-software", label: "Custom software & web applications" },
    { value: "marketing-seo", label: "Digital marketing & local SEO" },
    { value: "automation", label: "Business automation" },
    { value: "customer-experience", label: "CRM & customer experience" },
    { value: "not-sure", label: "Not sure yet" },
  ],
};
