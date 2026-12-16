import Image from "next/image";
import { heroMosaic, heroTiles } from "@/content/home";

// Decorative moving mosaic beside the Home headline. Server component: the motion is CSS only (app/globals.css).
// Tiles are 200x250 px at full size. Text inside is sized in em from the tile's own width (1em = 13 px at 200 px),
// so a tile looks the same at every size.

function Tile({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={`@container relative mb-2 aspect-[4/5] overflow-hidden rounded-[16px] lg:mb-3 lg:rounded-[20px] ${className}`}>
      <div className="flex h-full flex-col text-[length:max(8px,6.5cqw)] leading-[1.35]">{children}</div>
    </div>
  );
}

const labelTones = {
  ink: "bg-ink text-white",
  signal: "bg-signal text-ink",
  peach: "bg-peach text-ink",
  mist: "bg-mist text-ink",
  paper: "border border-line bg-paper text-ink",
};

function Label({ tone, text }: { tone: keyof typeof labelTones; text: string }) {
  return (
    <Tile className={labelTones[tone]}>
      <div className="mt-auto p-[10cqw] text-[length:max(12px,10cqw)] leading-[1.2] font-semibold">{text}</div>
    </Tile>
  );
}

function Chat({ customer, business }: { customer: string; business: string }) {
  return (
    <Tile className="bg-mist text-ink">
      <div className="flex h-full flex-col justify-center gap-[0.8em] p-[0.9em]">
        <p className="ml-auto max-w-[85%] rounded-[1em] bg-peach px-[0.8em] py-[0.6em]">{customer}</p>
        <p className="max-w-[90%] rounded-[1em] border border-line bg-paper px-[0.8em] py-[0.6em]">{business}</p>
      </div>
    </Tile>
  );
}

function Booking({ selected }: { selected: number }) {
  return (
    <Tile className="border border-line bg-paper text-ink">
      <div className="flex h-full flex-col gap-[0.5em] p-[1em]">
        <p className="mb-[0.2em] text-[1.15em] font-semibold">{heroMosaic.booking.title}</p>
        {heroMosaic.booking.times.map((time, i) => (
          // Ink on Signal, not white: white only passes AA contrast there as large text (docs/Design.md).
          <p key={time} className={`flex flex-1 items-center rounded-[0.7em] px-[0.9em] ${i === selected ? "bg-signal font-bold" : "bg-mist"}`}>
            {time}
          </p>
        ))}
      </div>
    </Tile>
  );
}

const icon = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Reminder() {
  return (
    <Tile className="bg-peach text-ink">
      <div className="flex h-full flex-col p-[1.3em]">
        <svg {...icon} className="size-[2.2em]">
          <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8M10 20.5a2.2 2.2 0 0 0 4 0" />
        </svg>
        <p className="mt-auto text-[1.15em] font-semibold">{heroMosaic.reminder.title}</p>
        <p className="mt-[0.3em]">{heroMosaic.reminder.text}</p>
      </div>
    </Tile>
  );
}

function Maps() {
  const { business, status, action } = heroMosaic.maps;
  return (
    <Tile className="border border-line bg-paper text-ink">
      <div className="flex h-full flex-col p-[1.3em]">
        <svg {...icon} className="size-[2.2em] text-signal">
          <path d="M12 21.5s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
        <p className="mt-auto text-[1.15em] font-semibold">{business}</p>
        <p className="text-graphite">{status}</p>
        <p className="mt-[0.8em] border-t border-line pt-[0.8em]">
          <span className="inline-block rounded-full border border-ink px-[1em] py-[0.3em] font-semibold">{action}</span>
        </p>
      </div>
    </Tile>
  );
}

// Photo slots: add public/images/hero/salon.jpg (salon interior), dental.jpg (clinic reception) and restaurant.jpg
// (restaurant or cafe), then restart or redeploy; next.config.ts finds them. Portrait 4:5, at least 600x750 px,
// real Indian small businesses, warm natural light, no visible brand names.
function Photo({ name }: { name: keyof typeof heroMosaic.photoLabels }) {
  if (process.env.HERO_PHOTOS?.split(",").includes(name)) {
    return (
      <Tile className="bg-line">
        <Image src={`/images/hero/${name}.jpg`} alt="" fill sizes="(width >= 1024px) 200px, 33vw" className="object-cover" />
      </Tile>
    );
  }
  return (
    <Tile className="bg-line text-graphite">
      <p className="m-auto p-[0.6em] text-center">{heroMosaic.photoLabels[name]}</p>
    </Tile>
  );
}

// Order matches heroTiles in content/home.ts.
const [websites, mobileApps, customSoftware, localSeo, automation, crm] = heroTiles;
const [chat1, chat2] = heroMosaic.chats;

function Column1() {
  return (
    <>
      <Label tone="ink" text={websites} />
      <Chat {...chat1} />
      <Photo name="salon" />
      <Label tone="peach" text={localSeo} />
      <Booking selected={3} />
    </>
  );
}

function Column2() {
  return (
    <>
      <Label tone="signal" text={mobileApps} />
      <Maps />
      <Label tone="mist" text={automation} />
      <Photo name="dental" />
      <Reminder />
    </>
  );
}

function Column3() {
  return (
    <>
      <Photo name="restaurant" />
      <Label tone="paper" text={crm} />
      <Chat {...chat2} />
      <Label tone="ink" text={customSoftware} />
      <Booking selected={1} />
    </>
  );
}

export function HeroMosaic() {
  return (
    <div aria-hidden="true" data-testid="hero-mosaic" className="hero-mosaic grid h-[380px] grid-cols-3 gap-2 overflow-hidden md:h-[460px] lg:h-full lg:gap-3">
      {[Column1, Column2, Column3].map((Column, i) => (
        // Outer element: entrance. Inner track: endless loop, so it holds the tiles twice.
        <div key={i} className={`hero-column c${i + 1} min-w-0`}>
          <div className="hero-track">
            <Column />
            <Column />
          </div>
        </div>
      ))}
    </div>
  );
}
