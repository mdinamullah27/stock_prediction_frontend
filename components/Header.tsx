"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { IconArrow, IconBrain, IconClose, IconMenu } from "./Icons";

import { changeLanguage } from "@/app/language";
import { useLocale, useTranslations } from "./LocaleProvider";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/information", label: "Stroke Information" },
  { href: "/prevention", label: "Prevention & Recovery" },
];

export function Header() {
  const locale = useLocale();
  const t = useTranslations();
  const [changingLanguage, startLanguageChange] = useTransition();
  const alternate = locale === "bn" ? "en" : "bn";
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const languageHash = useRef<{ pathname: string; hash: string } | null>(null);

  useEffect(() => {
    const previous = languageHash.current;
    languageHash.current = null;
    if (previous?.pathname === window.location.pathname && previous.hash !== window.location.hash) {
      window.history.replaceState(window.history.state, "", previous.hash);
    }
  }, [locale]);

  function switchLanguage() {
    languageHash.current = {
      pathname: window.location.pathname,
      hash: window.location.hash,
    };
    startLanguageChange(async () => changeLanguage(alternate));
  }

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
        <Link href="/" className="brand" aria-label={t("StrokeAware home")}>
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
          {t("Menu")}
        </button>

        <nav
          id="main-nav"
          className={`nav ${open ? "open" : ""}`}
          aria-label={t("Main navigation")}
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {t(l.label)}
            </Link>
          ))}
          <Link
            href="/assistant"
            className="nav-cta"
            aria-current={pathname === "/assistant" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {t("AI Assistant")} <IconArrow width={15} height={15} />
          </Link>
        </nav>
        <button
          type="button"
          className="language-switch"
          lang={alternate}
          aria-label={alternate === "bn" ? "বাংলায় দেখুন" : "View in English"}
          aria-busy={changingLanguage}
          disabled={changingLanguage}
          onClick={switchLanguage}
        >
          {alternate === "bn" ? "বাংলা" : "English"}
        </button>
      </div>
    </header>
  );
}
