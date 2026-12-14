// shortcut: text stand-in, because the logo SVGs from docs/Design.md are not in the repo yet.
// Once they are in public/brand/, render ELIWAIT-Technologies-primary-light.svg (tone "dark")
// and ELIWAIT-Technologies-alternate-dark.svg (tone "light") here with next/image.
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span
      aria-hidden="true"
      className={`text-[28px] leading-none font-bold tracking-tight ${tone === "light" ? "text-white" : "text-ink"}`}
    >
      eliwait
    </span>
  );
}
