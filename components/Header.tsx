"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconBrain, IconClose, IconMenu } from "./Icons";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/information", label: "Stroke Information" },
  { href: "/prevention", label: "Prevention & Recovery" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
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
          <span className="brand-text">
            <span className="brand-name">StrokeAware</span>
            <span className="tag">Brain Stroke Awareness &amp; AI Assistant</span>
          </span>
        </Link>

        <button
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
              className={pathname === l.href ? "active" : undefined}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/assistant"
            className={`nav-cta ${pathname === "/assistant" ? "active" : ""}`}
          >
            AI Assistant
          </Link>
        </nav>
      </div>
    </header>
  );
}
