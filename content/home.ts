// Home page copy. Services, problems and industries live in their own files.

export const hero = {
  heading: "Your customers stop waiting. Your business keeps moving.",
  text: "ELIWAIT Technologies sets up WhatsApp automation, online booking, websites and local SEO for salons, clinics, restaurants and local shops. Enquiries get answered, bookings get confirmed and follow-ups go out on their own.",
  note: "Free consultation, no obligation.",
};

// The drawn WhatsApp booking mockup in the hero.
export const mockup = {
  label: "Example: a salon customer books a haircut on WhatsApp and gets an automatic reply.",
  business: "Glow Salon",
  subtitle: "Automated by ELIWAIT",
  messages: [
    { from: "customer", text: "Hi, can I book a haircut for tomorrow evening?", time: "10:42 pm" },
    { from: "business", text: "Hi Priya! Tomorrow we have 6:00 pm or 7:30 pm free. Which suits you?", time: "10:42 pm" },
    { from: "customer", text: "7:30 please", time: "10:43 pm" },
    { from: "business", text: "Booked: haircut, tomorrow at 7:30 pm. We'll remind you 2 hours before.", time: "10:43 pm" },
  ],
  badgeValue: "2 sec",
  badgeText: "reply time, at 10:42 pm",
};

export const problemsSection = {
  heading: "Where local businesses lose customers, and how we fix it",
  intro: "Every lost customer starts with a wait. Each problem on the left has a fix on the right.",
};

export const servicesSection = {
  heading: "Four ways we keep your business moving",
  linkLabel: "See details",
};

export const industriesSection = {
  heading: "Built for businesses that run on bookings",
  more: "We also work with gyms and fitness studios, retail and local shops, and other service businesses.",
  moreLink: { label: "See all industries", href: "/industries" },
  linkLabel: "See details", // same wording as the service cards
};

export const howItWorks = {
  heading: "How it works",
  steps: [
    {
      title: "Free consultation",
      text: "Tell us how you take enquiries and bookings today. We show you where customers are left waiting.",
    },
    {
      title: "Setup",
      text: "We build the automation, website or listing and connect it to your WhatsApp number.",
    },
    {
      title: "It runs on its own",
      text: "Customers get answers and reminders around the clock. You see every lead in one place.",
    },
  ],
};

export const whyEliwait = {
  heading: "Why ELIWAIT",
  points: [
    {
      title: "One partner for everything",
      text: "Automation, website and Google listing from one team, so they work together.",
    },
    {
      title: "Made for small businesses",
      text: "Plans and tools sized for a salon or a clinic, not a corporation.",
    },
    {
      title: "Support on WhatsApp",
      text: "Reach us the same way your customers reach you.",
    },
  ],
};
