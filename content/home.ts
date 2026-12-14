// Home page copy. Services, problems and industries live in their own files.

export const hero = {
  heading: "Websites, apps and digital solutions that grow your business",
  text: "ELIWAIT Technologies builds websites, mobile apps, custom software and digital marketing for growing businesses, with automation that keeps customers from waiting.",
  note: "Free quote, no obligation.",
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

export const servicesSection = {
  heading: "Everything your business needs online",
  linkLabel: "See details",
};

export const industriesSection = {
  heading: "Built for businesses like yours",
  more: "We also work with gyms and fitness studios, retail and local shops, and other service businesses.",
  moreLink: { label: "See all industries", href: "/industries" },
  linkLabel: "See details", // same wording as the service cards
};

export const howItWorks = {
  heading: "How it works",
  steps: [
    { title: "Discover", text: "We learn how your business works today and what you want to improve." },
    { title: "Design", text: "We plan the solution and show you how it will look and work before we build it." },
    { title: "Develop", text: "We build and test it, and keep you updated on WhatsApp as we go." },
    { title: "Launch & support", text: "We launch it, show you how to use it and stay a message away for support." },
  ],
};

// To confirm: proposed in the repositioning brief, not yet approved as final copy.
export const whyEliwait = {
  heading: "Why ELIWAIT",
  points: [
    { title: "One team for everything", text: "Web, apps, marketing and automation from one team, so it all works together." },
    { title: "Built for small and medium businesses", text: "Solutions sized for a growing business, not a corporation." },
    { title: "Clear quotes before work starts", text: "You see the scope and price in writing before we begin." },
    { title: "Support on WhatsApp", text: "Reach us the same way your customers reach you." },
  ],
};

export const problemsSection = {
  heading: "Common problems, and how we fix them",
  intro: "Each problem on the left has a fix on the right.",
};
