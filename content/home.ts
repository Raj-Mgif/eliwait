// Home page copy. Services, problems and industries live in their own files.

// The headline is stored as lines so each one can slide in; it still reads as one sentence.
const headlineLines = ["Websites, apps", "and digital", "solutions that", "grow your business"];

export const hero = {
  headlineLines,
  heading: headlineLines.join(" "),
  text: "ELIWAIT Technologies builds websites, mobile apps, custom software and digital marketing for growing businesses, with automation that keeps customers from waiting.",
};

// Labels in the hero mosaic, one per service. components/HeroMosaic.tsx relies on this order.
export const heroTiles = ["Websites", "Mobile apps", "Custom software", "Local SEO", "Automation", "CRM"];

// One large centred word per mosaic column, left to right.
export const heroWords = ["Automate", "Innovate", "Elevate"];

// The other mosaic tiles. Glow Salon is a made-up demo business, not a client.
export const heroMosaic = {
  chats: [
    { customer: "Do you have a slot at 6?", business: "Yes, 6:15 pm is free. Shall I book it?" },
    { customer: "Can I order for pickup?", business: "Sure. Your order will be ready in 20 minutes." },
  ],
  booking: { title: "Book a visit", times: ["10:00", "11:30", "2:00", "6:15"] },
  reminder: { title: "Reminder", text: "Your appointment is tomorrow at 11:00 am." },
  maps: { business: "Glow Salon", status: "Open now", action: "Directions" },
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
