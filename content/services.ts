// The six services, in this order everywhere (docs/prd.md section 5). `id` is the anchor on /solutions and the
// form's service value (docs/Feature.md F7, F11). `summary` and `bullets` are the Home card; the `page…` fields
// and `problems` are for /solutions. Only sub-services listed in docs/prd.md.

export const services = [
  {
    id: "website",
    title: "Website development",
    summary: "Fast, mobile-first websites that turn visitors into enquiries.",
    bullets: ["Business websites", "Website redesign", "Landing pages"],
    pageSummary: "A new website, a redesign or a landing page, built to load fast on any phone.",
    pageBullets: ["Business websites", "Website redesign", "Landing pages"],
    problems: [
      "No professional website",
      "An old site that doesn't work on phones",
      "Bookings that can't be made online",
      "Customers struggling to find your information and services online",
      "Lost customers due to slow, confusing or hard-to-use websites",
    ],
  },
  {
    id: "mobile-apps",
    title: "Mobile app development",
    summary: "Android and iOS apps your customers keep on their phones.",
    bullets: ["Android apps", "iOS (iPhone) apps"],
    pageSummary: "Apps that let your customers book, order and stay in touch from their phone.",
    pageBullets: ["Android apps", "iOS (iPhone) apps"],
    problems: ["No app for customers who come back often", "Customers who forget about you between visits"],
  },
  {
    id: "custom-software",
    title: "Custom software & web applications",
    summary: "Web apps, booking and management systems built around how you work.",
    bullets: ["Custom web applications", "Booking and management systems", "Business integrations"],
    pageSummary: "Software built around how you work, connected to the tools you already use.",
    pageBullets: ["Custom web applications", "Booking and management systems", "Business integrations"],
    problems: [
      "Bookings managed by hand",
      "Customer and order details spread across chats and notebooks",
      "The same details typed into several tools",
    ],
  },
  {
    id: "marketing-seo",
    title: "Digital marketing & local SEO",
    summary: "Get found on Google, Maps and social media by people nearby.",
    bullets: [
      "Google Business Profile setup",
      "Local SEO and Google Maps visibility",
      "Social media setup and content",
      "Google and Meta ads",
      "Monthly performance reports",
    ],
    pageSummary: "Get found by people searching for what you do, near where you are.",
    pageBullets: [
      "Google Business Profile setup and optimisation",
      "Local SEO and Google Maps visibility",
      "Social media setup and content",
      "Google and Meta ads",
      "Monthly performance reports",
    ],
    problems: [
      "Hard to find on Google",
      "Competitors show up first on Maps",
      "No time to post on social media",
      "Low website traffic and few customer enquiries",
      "Hard to build trust and visibility with local customers",
    ],
  },
  {
    id: "automation",
    title: "Business automation",
    summary: "WhatsApp replies, reminders and follow-ups that run on their own.",
    bullets: ["WhatsApp automation and chatbots", "Automated reminders and notifications", "Enquiry and lead management"],
    pageSummary: "WhatsApp replies, reminders and follow-ups that run on their own, day and night.",
    pageBullets: ["WhatsApp automation and chatbots", "Automated reminders and notifications", "Enquiry and lead management"],
    problems: [
      "Enquiries go unanswered while you're busy",
      "Missed customer enquiries",
      "Appointments managed by hand",
      "Messages after closing time",
      "Customers who don't show up",
      "Hours lost to repetitive admin",
      "Lost leads and inconsistent follow-ups",
    ],
  },
  {
    id: "customer-experience",
    title: "CRM & customer experience",
    summary: "Know your customers and bring them back.",
    bullets: ["Customer management (CRM)", "Feedback and review collection", "Customer support tools", "Loyalty and retention"],
    pageSummary: "Keep customers coming back after their first visit.",
    pageBullets: ["Customer management (CRM)", "Feedback and review collection", "Customer support tools", "Loyalty and retention"],
    problems: [
      "Customers forgotten after the first visit",
      "Few online reviews",
      "Customer details scattered across chats and notebooks",
      "Slow replies to customer questions and complaints",
      "Hard to keep customers engaged and coming back",
    ],
  },
];

export const solutionsPage = {
  heading: "Six services. One team to grow your business.",
  text: "Websites, apps, software, marketing and automation. Pick one service or combine them.",
  setupHeading: "What we set up",
  problemsHeading: "Problems it solves",
};
