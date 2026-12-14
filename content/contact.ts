import { otherIndustries, topIndustries } from "./industries";
import { services } from "./services";

// Contact page and consultation form copy. Option values match docs/API.md.

export const contactPage = {
  title: "Contact",
  description: "Book a free consultation with ELIWAIT Technologies. We reply on WhatsApp.",
  heading: "Book a free consultation",
  text: "Tell us a little about your business. We'll reply on WhatsApp and show you where your customers are waiting.",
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
    messagePlaceholder: "How do you take bookings and enquiries today?",
    consent: "I agree to be contacted by ELIWAIT on WhatsApp, phone or email about my request.",
  },
  submit: "Book my free consultation",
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
  services: [
    ...services.map((s) => ({ value: s.id, label: s.title })),
    { value: "not-sure", label: "Not sure yet" },
  ],
};
