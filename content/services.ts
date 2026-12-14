// The four services. `id` is the anchor on /solutions and the form's service value (docs/Feature.md F7, F11).
// `summary` and `bullets` are the short Home versions; the `page…` fields and `problems` are for /solutions.

export const services = [
  {
    id: "automation",
    title: "Business automation",
    summary: "Let WhatsApp, bookings and follow-ups run on their own.",
    bullets: [
      "WhatsApp automation and chatbots",
      "Appointment and reservation management",
      "Automated reminders and notifications",
      "Customer enquiry management",
      "Lead capture and follow-ups",
    ],
    pageSummary: "Let WhatsApp, bookings and follow-ups run on their own, day and night.",
    pageBullets: [
      "WhatsApp automation and chatbots",
      "Appointment and reservation management",
      "Automated reminders and notifications",
      "Customer enquiry management",
      "Lead capture and follow-ups",
    ],
    problems: [
      "Enquiries go unanswered while you're busy",
      "Appointments managed by hand",
      "Messages after closing time",
      "Customers who don't show up",
      "Hours lost to repetitive admin",
    ],
  },
  {
    id: "web-mobile",
    title: "Web & mobile development",
    summary: "Give customers a place to find you, book and buy.",
    bullets: [
      "Business websites",
      "Website redesign",
      "Custom web applications",
      "Android and iOS apps",
      "Booking and management systems",
    ],
    pageSummary: "Give customers a fast place to find you, book and buy, on any phone.",
    pageBullets: [
      "Business websites",
      "Website redesign",
      "Custom web applications",
      "Android and iOS apps",
      "Booking and management systems",
    ],
    problems: [
      "No professional website",
      "An old site that doesn't work on phones",
      "Bookings that can't be made online",
    ],
  },
  {
    id: "marketing-seo",
    title: "Digital marketing & local SEO",
    summary: "Get found by people searching nearby.",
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
    ],
  },
  {
    id: "customer-experience",
    title: "Customer experience",
    summary: "Keep customers coming back.",
    bullets: [
      "Customer management (CRM)",
      "Feedback and review collection",
      "Customer support tools",
      "Loyalty and retention",
      "Custom integrations",
    ],
    pageSummary: "Keep customers coming back after their first visit.",
    pageBullets: [
      "Customer management (CRM)",
      "Feedback and review collection",
      "Customer support tools",
      "Loyalty and retention systems",
      "Custom business integrations",
    ],
    problems: [
      "Customers forgotten after the first visit",
      "Few online reviews",
      "Customer details scattered across chats and notebooks",
    ],
  },
];

export const solutionsPage = {
  title: "Solutions",
  description: "Business automation, web and mobile development, local SEO and customer experience for small businesses.",
  heading: "Four solutions. One goal: no customer left waiting.",
  text: "Pick one service or combine them. Each one removes a place where your customers wait today.",
  setupHeading: "What we set up",
  problemsHeading: "Problems it solves",
};
