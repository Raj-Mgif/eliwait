// "Our work" page copy.
// The testimonials below are SAMPLES (isSample: true): replace them with real client words before launch, and
// never invent client names. Samples never show on the production site (lib/testimonials.ts).

// Hidden for now. The page lives in app/_work (the underscore takes it out of routing, so /work is a 404), and false
// drops its nav and footer link and its sitemap entry. To bring it back: rename app/_work to app/work and set this to true.
export const showWorkPage = false;

export type Testimonial = { quote: string; name: string; business: string; isSample: boolean };

export const workHero = {
  tag: "Our work",
  heading: "Ideas into reality. Solutions that matter.",
  text: "A showcase of the digital products and technology solutions we've designed and developed to solve real-world problems.",
  note: "Explore our work and see how we turn business challenges into practical digital experiences.",
};

export const featured = {
  tag: "Featured project",
  counter: "01 / Featured work",
  title: "Splitmate",
  tagline: "Shared expenses without the awkward maths.",
  description: "Split expenses, track balances and simplify group settlements, all in one place.",
  highlights: [
    { title: "Flexible splitting.", text: "Equal, exact amounts, percentages or shares." },
    { title: "Clear balances.", text: "Every transaction can be traced." },
    { title: "Smart settlements.", text: "Fewer payments to settle up." },
  ],
  tagsLabel: "Project type",
  tags: ["Expense management", "Financial tracking", "Mobile app"],
  ask: {
    heading: "Have a similar problem to solve?",
    text: "Let's build a solution for your business.",
    href: "/contact?service=mobile-apps",
  },
  // The link stays hidden until this is a real https:// address. U+FE0E keeps the arrow from showing as an emoji.
  visit: { label: "Visit project ↗︎", url: "[SPLITMATE URL]" },
};

// The drawn Splitmate app screen.
export const splitmateMockup = {
  label: "Splitmate app screen (illustration)",
  group: "Weekend trip",
  summaryLabel: "You are owed",
  summaryAmount: "₹1,250",
  settle: "Settle up",
  rows: [
    { label: "Aman owes you", amount: "₹750", owed: true },
    { label: "Riya owes you", amount: "₹500", owed: true },
    { label: "Hotel stay split 4 ways", amount: "₹2,000", owed: false },
  ],
  splitOptions: ["Equal", "Exact", "%", "Shares"], // the first one is shown as active
};

export const feedback = {
  eyebrow: "Client feedback",
  heading: "Words that matter.",
  intro: "Our greatest achievement is the trust we build through the work we deliver.",
  sampleLabel: "Sample",
  swipeHint: "Swipe to see more →",
  closing: {
    heading: "Your next success story could be here.",
    text: "Your next project",
    cta: { label: "Let's work together", href: "/contact" },
  },
};

export const testimonials: Testimonial[] = [
  {
    quote: "Clients used to wait hours for a reply. Now WhatsApp answers in seconds and books the slot for us.",
    name: "[CLIENT NAME]",
    business: "[Salon, city]",
    isSample: true,
  },
  {
    quote: "Appointment reminders cut our no-shows. Patients now confirm on WhatsApp the day before.",
    name: "[CLIENT NAME]",
    business: "[Dental clinic, city]",
    isSample: true,
  },
  {
    quote: "Our new website shows up on Google Maps and the menu loads fast on phones. Orders started coming in directly.",
    name: "[CLIENT NAME]",
    business: "[Restaurant, city]",
    isSample: true,
  },
  {
    quote: "One team built the website, the booking system and the Google profile. We didn't have to chase three vendors.",
    name: "[CLIENT NAME]",
    business: "[Gym, city]",
    isSample: true,
  },
  {
    quote: "We finally know which leads came from Instagram and which from Google. Follow-ups don't get missed.",
    name: "[CLIENT NAME]",
    business: "[Retail store, city]",
    isSample: true,
  },
];
