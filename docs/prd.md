# PRD: ELIWAIT Technologies website

| | |
|---|---|
| Product | Company website for ELIWAIT Technologies |
| Version | 1.0 (Phase 1 launch) |
| Status | Planned |
| Owner | ELIWAIT Technologies |

## 1. Summary

ELIWAIT Technologies is a full-service digital solutions company. The website explains what ELIWAIT does in terms of the problems a business owner already has, then turns visitors into quote requests.

**Positioning (2026-12-15):** ELIWAIT Technologies builds websites, mobile apps, software and digital marketing that help growing businesses win and keep customers.

**Secondary message:** "no more waiting" (speed, quick replies, fast delivery). The approved design and page structure are unchanged; only the copy moved to the new positioning.

## 2. Problem

Local businesses lose customers who wait: enquiries left unanswered, appointments booked by hand, follow-ups forgotten, a weak Google presence. ELIWAIT fixes this, but it has no website yet, so it can't be found, explain its services or collect leads.

## 3. Goals

| Goal | Measure |
|---|---|
| Generate leads | Consultation form submissions and WhatsApp chats started |
| Explain the offer in seconds | A visitor understands the four services from the home page alone |
| Be found locally | Indexed on Google, with a Google Business Profile linked |
| Look credible | A professional site that matches the ELIWAIT brand |

Non-goals for Phase 1: client logins, online payments, a blog, case studies, products, careers.

## 4. Target users

| User | Need |
|---|---|
| Owner of a salon or barber shop (priority 1) | Fewer missed bookings, automatic reminders |
| Dental clinic owner or manager (priority 2) | Appointment booking, reminders, patient enquiries |
| Restaurant or cafe owner (priority 3) | Reservations, WhatsApp orders, digital menu |
| Gyms, retail shops, other service businesses | Enquiries, bookings, follow-ups |

Most visitors arrive on a phone, often from WhatsApp, Instagram or Google Maps.

## 5. Services shown on the site

Six services with equal weight, in this order (split on 2026-12-15 from the earlier four; nothing new added). Each is one section on `/solutions` with its own anchor.

1. **Website Development** (`#website`): business websites, website redesign, landing pages.
2. **Mobile App Development** (`#mobile-apps`): Android and iOS apps.
3. **Custom Software & Web Applications** (`#custom-software`): custom web apps, booking and management systems, business integrations.
4. **Digital Marketing & Local SEO** (`#marketing-seo`): Google Business Profile, local SEO and Maps visibility, social media, Google and Meta ads, monthly reports.
5. **Business Automation** (`#automation`): WhatsApp automation and chatbots, reminders and notifications, enquiry and lead management.
6. **CRM & Customer Experience** (`#customer-experience`): customer management, feedback and reviews, support tools, loyalty and retention.

## 6. Scope: Phase 1 pages

| Page | Purpose |
|---|---|
| Home | Value proposition, problems → solutions, services, industries, how it works, why ELIWAIT, call to action |
| Solutions | The six services in detail |
| Industries | One section per industry, top three first |
| Our work | Featured project and client feedback |
| About | Story, mission, vision, approach |
| Contact | Quote form, WhatsApp, email, location, FAQ |
| Privacy Policy | How form and WhatsApp data is used |
| Terms | Website terms of use |

Phase 2: Case Studies. Later: Products, Careers.

## 7. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| F1 | Every page has a header with the logo, navigation and a "Book a free consultation" button | Must |
| F2 | A floating WhatsApp button on every page opens a chat with a prefilled message | Must |
| F3 | The consultation form collects name, business name, phone, email (optional), industry, service and message | Must |
| F4 | A form submission is stored and the team is notified by email within a minute | Must |
| F5 | The form rejects spam (honeypot field and rate limit) | Must |
| F6 | The visitor sees a clear success or error message | Must |
| F7 | Every page has its own title, meta description and social share image | Must |
| F8 | A sitemap.xml and robots.txt are generated | Must |
| F9 | Page views and button clicks are measured | Should |
| F10 | Structured data (LocalBusiness) on the home page | Should |

## 8. Non-functional requirements

- Mobile-first, fully usable from 360 px wide.
- Lighthouse scores of 90+ for performance, accessibility, best practices and SEO on mobile.
- Largest Contentful Paint under 2.5 s on a 4G phone.
- WCAG 2.1 AA: colour contrast, keyboard navigation, labelled form fields.
- HTTPS only. No personal data in logs.

## 9. Content rules

- Use the problem → solution framing throughout.
- No invented clients, testimonials, numbers or results. Case studies only once there is real work.
- Plain, short sentences that a busy shop owner can scan.

## 10. Open questions

- [ ] Confirm service 03 (Digital Marketing & Local SEO)
- [ ] Final tagline
- [ ] WhatsApp number, email, city and address
- [ ] "Why ELIWAIT" points: local support, affordable plans, one partner for everything
- [ ] Real photos or drawn mockups at launch
- [ ] Domain name
