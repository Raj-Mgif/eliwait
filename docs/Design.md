# Design: ELIWAIT Technologies website

The site uses the finished ELIWAIT logo suite and colour theme without changes. Source of truth: the "ELIWAIT logo concepts" design canvas (concept 9, colour theme and logo suite boards).

## Brand idea

ELIWAIT ends the wait. The logo shows it: the **e** is a clock and the **a** is a loading spinner. On the site, Signal Orange means "speed, time, action" and is used for nothing else.

## Logo

| Asset | File | Use |
|---|---|---|
| Primary logo | `ELIWAIT-Technologies-primary-light.svg` / `-dark.svg` | Header, footer, documents |
| Alternate logo | `ELIWAIT-Technologies-alternate-light.svg` / `-dark.svg` | Square spaces, social profiles, splash screens |
| Favicon | `favicon.ico`, `favicon-32.png`, `favicon-180.png` (Apple), `favicon-192.png` (Android) | Browser tab, home-screen icon |

In the repo: the primary logo is in `public/brand/` (`ELIWAIT-Technologies-primary-light.svg`, Ink for light backgrounds; `-primary-dark.svg`, white for dark backgrounds), with the originals in `design/`. The footer uses `-primary-dark.svg` until the alternate logo arrives. Shown 36 px tall (128 px wide).

Final logo: concept 9, the all-lowercase "eliwait" wordmark with the clock e and spinner a (locked on the design canvas).

### Approved colour combinations

| Name | Background | Logo | Accent (clock hand, spinner) |
|---|---|---|---|
| Primary | Paper #FFFFFF | Ink #111111 | Signal Orange #FF4D17 |
| Dark mode | Ink #111111 | Paper #FFFFFF | Signal Orange #FF4D17 |
| Bold | Signal Orange #FF4D17 | Paper #FFFFFF | Ink #111111 |
| Soft | Warm Mist #F5F1EB | Ink #111111 | Signal Orange #FF4D17 |

Rules: keep clear space at least as wide as the clock e around the logo. Minimum width 120 px for the primary logo; below that, use the favicon icon. Never stretch, recolour, outline or rotate it.

## Colour tokens

| Token | Hex | Use |
|---|---|---|
| `ink` | #111111 | Headings, logo, dark sections |
| `signal` | #FF4D17 | Primary buttons, WhatsApp button, spinner, highlights about speed |
| `paper` | #FFFFFF | Main background |
| `mist` | #F5F1EB | Alternate section background |
| `ember` | #C2360A | Orange text and links on light backgrounds |
| `peach` | #FFE3D6 | Tags, soft highlights |
| `graphite` | #4A4A4A | Body text |
| `line` | #E6E1D8 | Borders and dividers |

Balance: about 60% Paper or Mist, 30% Ink, 10% Signal Orange.
Contrast: white text on Signal Orange only at 18 px bold or larger. For small orange text, use Ember.

## Typography

Poppins from Google Fonts, weights 400, 600 and 700.

| Style | Size (mobile / desktop) | Weight | Line height |
|---|---|---|---|
| Display (hero) | 40 / 64 px | 700 | 1.1 |
| H2 | 30 / 44 px | 700 | 1.15 |
| H3 | 20 / 24 px | 600 | 1.3 |
| Body | 16 / 18 px | 400 | 1.6 |
| Small / labels | 14 px | 500 | 1.4 |
| Eyebrow | 13 px, uppercase, +0.12em tracking | 600 | 1.2 |

## Layout

- Container max width 1200 px, side padding 20 px (mobile) and 32 px (desktop).
- 8 px spacing scale: 8, 16, 24, 32, 48, 64, 96, 128.
- Section padding: 64 px mobile, 112 px desktop.
- Radius: 12 px for inputs, 20 px for cards, 999 px for buttons and tags.
- Breakpoints: 640, 768, 1024, 1280 px.

## Components

| Component | Notes |
|---|---|
| Header | Logo left, nav centre, "Get a free quote" right; becomes a menu button under 1024 px; sticky with a white background |
| Button, primary | Signal Orange fill, white text, 48 px tall |
| Button, secondary | Ink outline, Ink text |
| WhatsApp button | Floating bottom right, 56 px circle, Signal Orange, `aria-label="Chat on WhatsApp"` |
| Problem → solution card | Problem in Graphite with a strike-through clock icon, solution in Ink with an orange arrow |
| Service card | Title, one line, up to 5 bullets, "See details" link. Six cards: 3 columns from 1024 px, 2 from 768 px, 1 on phones |
| Industry card | Photo slot or drawn illustration, name, one line |
| Step | Big number, title, one sentence (How it works) |
| Feedback card | On Ink: 360 px wide (290 px under 1024 px), 20 px radius, 1 px white border at 18%, Signal quote mark, white text, name and business under a divider. Closing card: Signal with Ink text and a dark button |
| App mockup panel | White, 28 px radius, Line border, holding a phone drawn in code (14 px Ink frame, 44 px radius, Mist screen) |
| CTA band | Ink background, white heading, orange button |
| Form field | Label above, 48 px tall, 12 px radius, error text in Ember below |
| Footer | Ink background, alternate logo, pages, contact details, social links, legal links |

## Home page, top to bottom

1. Header
2. Hero: headline, one-line explanation and two buttons (quote, WhatsApp) on the left; a moving mosaic of tiles on the right (below the text under 1024 px)
3. Problems → solutions (cards)
4. Six services
5. Industries, top three first
6. How it works: Discover → Design → Develop → Launch & support (4 columns from 1024 px)
7. Why ELIWAIT (4 points, 4 columns from 1024 px)
8. CTA band
9. Footer

### Hero mosaic (`components/HeroMosaic.tsx`)

- Three columns of six 4:5 tiles: service labels, chats, booking, reminder, Maps listing, photo slots, and one Ink word card per column (Automate, Innovate, Elevate, centred, `heroWords` in `content/home.ts`). Decorative, so `aria-hidden` with nothing focusable.
- Desktop: text column 520 px, tiles up to 200×250 px (they shrink between 1024 and 1248 px), 12 px gap, 20 px radius. Hero height is the screen minus the header, 640 to 880 px. Below 1024 px: a band 460 px tall (380 px on phones), 8 px gap, 16 px radius.
- Columns 1 and 3 sit 86 px lower, column 2 sits 12 px higher (40% of that below 1024 px).
- The selected booking time is Ink on Signal: white fails AA contrast at that size.
- Photos: the hero tiles and the industry cards share one square photo per industry, `public/images/industries/salon.jpg`, `dental.jpg` and `restaurant.jpg` (at least 1200×1200 px), cropped to each slot by `components/IndustryPhoto.tsx`. Restart or redeploy after adding one. A missing photo shows the placeholder.

## Our work page, top to bottom

1. Hero (Paper): eyebrow in Ember, heading, lead, two buttons, note
2. Featured project (Mist): app mockup panel left, details right from 1024 px; one column below
3. Client feedback (Ink): eyebrow in Signal, white heading, moving row of feedback cards that runs off the screen edges (no gradient fade)
4. CTA band
5. Footer

## Imagery

- Phase 1: drawn product mockups in code (WhatsApp chat, booking screen, reminder, Google Maps listing), in brand colours.
- Real photos go in fixed-ratio slots (4:3 for industries). Until they arrive, each slot shows `components/PhotoPlaceholder.tsx`: Mist, the primary logo and "Photo coming soon" (a picture icon instead of the logo in slots under 160 px wide, where the logo would be under its 120 px minimum).
- No stock photos that show other brands.
- No emoji, gradients or decorative blobs.

## Motion

All motion is CSS only, in `app/globals.css`. Easings: `--ease-expo`, `--ease-quart`, `--ease-quint`.

| Motion | Timing |
|---|---|
| Header slides down; then logo, nav links and button drop in | 950 ms; from 250 ms, links 60 ms apart |
| Home headline lines slide up from behind a clip | 1000 ms each, from 300 ms, 85 ms apart |
| Home lead, then the two buttons rise and fade in | 800 ms at 650 ms; 700 ms at 780 and 860 ms |
| Home mosaic columns rise and fade in | 2100 ms, from 150 ms, 100 ms apart |
| Home mosaic loop: columns 1 and 3 one way, column 2 the other; pauses on hover | 32 s, endless |
| Mobile menu items rise on every open | 420 ms, 50 ms apart |

The header entrance plays on a full page load only, not when moving between pages.

The spinner a in the header logo turns once on page load (800 ms). Cards fade up 16 px on scroll (300 ms). The feedback cards on Our work move left to right in a 40 s loop, only from 1024 px with a mouse, and stop on hover or focus. All motion is switched off for `prefers-reduced-motion`.

## Accessibility

Real `<button>` and `<a>` elements, visible focus ring (2 px Signal Orange), labels on every input, alt text on every image, `lang="en"`, skip-to-content link.
