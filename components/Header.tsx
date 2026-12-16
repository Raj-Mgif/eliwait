"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { consultation, nav, ui } from "@/content/site";
import { Button } from "./Button";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    menuButton.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      // Keep Tab inside the open menu (aria-modal), so focus can't reach the hidden page behind it.
      const items = document.getElementById("mobile-menu")?.querySelectorAll<HTMLElement>("a, button");
      if (e.key !== "Tab" || !items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const logoLink = (
    <Link href="/" aria-label={ui.logoAlt} onClick={() => setOpen(false)} className="intro-logo">
      <Logo />
    </Link>
  );

  return (
    <header className="intro-header sticky top-0 z-40 border-b border-line bg-paper">
      <div className="intro-bar wrap flex h-[72px] items-center gap-8">
        {logoLink}

        <nav aria-label={ui.mainNav} className="ml-auto hidden lg:block">
          <ul className="intro-nav flex gap-7 text-base text-ink">
            {nav.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`border-b-2 pb-1 hover:border-signal ${current ? "border-signal" : "border-transparent"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="intro-action hidden sm:block">
            <Button href={consultation.href}>{consultation.label}</Button>
          </div>
          <button
            ref={menuButton}
            type="button"
            aria-label={ui.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="intro-action flex size-12 items-center justify-center rounded-full text-ink lg:hidden"
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={ui.mainNav} className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden">
          <div className="wrap flex h-[72px] items-center justify-between border-b border-line">
            {logoLink}
            <button
              ref={closeButton}
              type="button"
              aria-label={ui.closeMenu}
              onClick={close}
              className="flex size-12 items-center justify-center rounded-full text-ink"
            >
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label={ui.mainNav} className="menu-items wrap flex flex-1 flex-col gap-8 py-10">
            <ul className="flex flex-col gap-5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="text-3xl font-bold text-ink aria-[current=page]:text-ember"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div>
              <Button href={consultation.href} onClick={() => setOpen(false)}>
                {consultation.label}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
