"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IconArrow, IconBrain, IconClose, IconMenu } from "./Icons";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/information", label: "Stroke Information" },
  { href: "/prevention", label: "Prevention & Recovery" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container bar">
        <Link href="/" className="brand" aria-label="StrokeAware home">
          <span className="brand-mark" aria-hidden>
            <IconBrain width={22} height={22} />
          </span>
          <span className="brand-name">StrokeAware</span>
        </Link>

        <button
          ref={menuButton}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose width={17} height={17} /> : <IconMenu width={17} height={17} />}
          Menu
        </button>

        <nav
          id="main-nav"
          className={`nav ${open ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/assistant"
            className="nav-cta"
            aria-current={pathname === "/assistant" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            AI Assistant <IconArrow width={15} height={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
