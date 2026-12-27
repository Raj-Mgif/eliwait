import { ui } from "@/content/site";
import { Logo } from "./Logo";

// Stands in for a photo until real ones arrive (docs/Missing-details.md). Decorative, so hidden from screen readers.
// The logo needs 120 px (docs/Design.md), so slots narrower than 160 px show a picture icon instead.
export function PhotoPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`@container flex flex-col items-center justify-center gap-3 bg-mist p-3 text-graphite ${className}`}>
      <div className="hidden @[10rem]:block">
        <Logo />
      </div>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-7 @[10rem]:hidden">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <circle cx="9" cy="10" r="2" />
        <path d="m21 16-5-5-9 9" />
      </svg>
      <p className="text-center text-[11px] leading-tight font-medium @[10rem]:text-sm">{ui.photoComingSoon}</p>
    </div>
  );
}
