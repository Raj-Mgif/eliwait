// Industries. The top three come first everywhere (docs/prd.md).
// `id` is the form's industry value (docs/API.md), used by /contact?industry=<id>.

export const topIndustries = [
  {
    id: "salon",
    name: "Salons & barber shops",
    summary: "A website clients can book from, reminders before every appointment and follow-ups that bring them back.",
    photoLabel: "Salon interior photo",
    pagePhotoLabel: "Salon photo",
    description: "Clients book by message and expect a quick answer. Missed messages become empty chairs.",
    bullets: [
      "Online and WhatsApp booking",
      "Reminders before every appointment",
      "Service menu and prices online",
      "Follow-ups that bring clients back",
    ],
  },
  {
    id: "dental",
    name: "Dental clinics",
    summary: "A clinic website, an online appointment system and a Google listing patients can find.",
    photoLabel: "Clinic reception photo",
    pagePhotoLabel: "Clinic photo",
    description:
      "Patients need answers, confirmed appointments and reminders, without the front desk being on the phone all day.",
    bullets: [
      "Appointment booking",
      "Automated reminders",
      "Answers to common patient questions",
      "Review requests after visits",
    ],
  },
  {
    id: "restaurant",
    name: "Restaurants & cafes",
    summary: "An ordering app, a strong Google Maps listing and quick WhatsApp replies at busy times.",
    photoLabel: "Restaurant photo",
    pagePhotoLabel: "Restaurant photo",
    description: "Guests reserve, order and ask questions at the busiest times of day.",
    bullets: ["Table reservations", "WhatsApp ordering", "Digital menus", "Offers for repeat guests"],
  },
];

export const otherIndustries = [
  {
    id: "gym",
    name: "Gyms & fitness studios",
    description: "Every enquiry is a possible membership if someone replies in time.",
    bullets: ["Membership enquiries", "Trial bookings", "Automated follow-ups"],
  },
  {
    id: "retail",
    name: "Retail & local shops",
    description: "Customers want to see what's in stock before they visit.",
    bullets: ["Online catalogues", "Enquiry handling", "Inventory and customer engagement"],
  },
  {
    id: "other",
    name: "Other service businesses",
    description: "Any business that runs on bookings or repeat customers.",
    bullets: ["Bookings", "Customer management", "Digital business solutions"],
  },
];

export const industriesPage = {
  heading: "Digital solutions for the businesses we know best",
  text: "We build for businesses where customers book, order and come back. These three come first.",
  ctaLabel: "Get a free quote for your business",
  othersHeading: "We also work with",
};
