import { getTranslations } from "@/lib/locale-server";
import Link from "next/link";
import type { ReactNode } from "react";
import { StepPhoto } from "./StepPhoto";
import { IconAlert, IconArrow, IconPhone } from "./Icons";

export async function PageHead({
  kicker,
  title,
  children,
  topics,
  compact = false,
  media,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
  topics?: readonly { id: string; label: string }[];
  compact?: boolean;
  media?: ReactNode;
}) {
  const t = await getTranslations();

  return (
    <header className={`page-head${compact ? " compact workspace-head" : ""}`}>
      <div className={`container${media ? " page-head-split" : ""}`}>
        <div className="page-head-title">
          <div className="kicker">{kicker}</div>
          <h1>{title}</h1>
        </div>
        {media && <div className="page-head-media">{media}</div>}
        <div className="page-head-details">
          {children && <div className="intro">{children}</div>}
          {topics && (
            <nav className="topic-nav" aria-label={t("On this page")}>
              {topics.map(({ id, label }) => (
                <Link key={id} href={`#${id}`}>{label} <IconArrow width={14} height={14} /></Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

export function Section({
  id,
  alt,
  kicker,
  title,
  intro,
  children,
}: {
  id?: string;
  alt?: boolean;
  kicker?: string;
  title?: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`section${alt ? " alt" : ""}`}>
      <div className="container section-layout">
        <div className="section-heading">
          {kicker && <div className="kicker">{kicker}</div>}
          {title && <h2>{title}</h2>}
          {intro && <p className="intro">{intro}</p>}
        </div>
        <div className="section-content">{children}</div>
      </div>
    </section>
  );
}

export async function EmergencyStrip() {
  const t = await getTranslations();

  return (
    <aside className="emergency-strip" aria-label={t("Emergency help")}>
      <div className="container">
        <span><IconAlert width={16} height={16} /> <strong>{t("Suspect a stroke?")}</strong> <span>{t("Get emergency help immediately.")}</span></span>
        <a href="tel:999" aria-label={t("Call 999 in Bangladesh")}><IconPhone width={15} height={15} />{" "}{t("Call 999")}{" "}<small>{t("· Bangladesh")}</small></a>
      </div>
    </aside>
  );
}

export async function EmergencyBanner({ compact = false }: { compact?: boolean }) {
  const t = await getTranslations();

  return (
    <div className="emergency">
      <h2 style={{ fontSize: compact ? "clamp(1.1rem, 2vw, 1.3rem)" : undefined }}>
        <IconAlert width={22} height={22} />
        {t("Suspected stroke? Call emergency services immediately.")}
      </h2>
      <p style={{ margin: 0, color: "var(--red-dark)" }}>
        {t("Stroke treatment only works in a hospital, and every minute counts. Call")}{" "}
        <strong>{t("999")}</strong>{" "}{t("(Bangladesh’s national emergency number — police, fire and ambulance) now —")}{" "}
        <strong>{t("do not wait")}</strong>{" "}{t("to see if symptoms improve, and do not wait for chatbot answers or image analysis.")}
      </p>
      <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <a href="tel:999" className="btn btn-danger btn-sm">
          <IconPhone width={16} height={16} />
          {t("Call 999 in Bangladesh")}
        </a>
        <Link href="/information#what-to-do" className="btn btn-outline btn-sm">
          {t("Emergency steps")}
          <IconArrow width={16} height={16} />
        </Link>
      </div>
      {!compact && <EmergencySteps />}
    </div>
  );
}

export async function EmergencySteps() {
  const t = await getTranslations();

  return (
    <ol className="steps">
      <li className="step">
        <StepPhoto photo={{ name: "emergency-call", alt: t("A family member calling for help beside a seated man") }} />
        <strong>
          <span className="n" aria-hidden="true">{t("1")}</span>
          {t("Call now")}
        </strong>
        {t("Dial your local emergency number. Do not drive the person yourself — an ambulance starts treatment on the way.")}
      </li>
      <li className="step">
        <StepPhoto photo={{ name: "emergency-time", alt: t("A caregiver writing a note beside a clock") }} />
        <strong>
          <span className="n" aria-hidden="true">{t("2")}</span>
          {t("Note the time")}
        </strong>
        {t("Write down when symptoms were last normal. This decides which treatments are possible.")}
      </li>
      <li className="step">
        <StepPhoto photo={{ name: "emergency-stay", alt: t("A caregiver keeping a seated man company while waiting for help") }} />
        <strong>
          <span className="n" aria-hidden="true">{t("3")}</span>
          {t("Stay with them")}
        </strong>
        {t("Keep the person calm and safe, loosen tight clothing, and be ready to tell responders what happened.")}
      </li>
    </ol>
  );
}

export async function SafetyNote({ children }: { children: ReactNode }) {
  const t = await getTranslations();

  return (
    <div className="note warn" role="note" style={{ marginTop: 24 }}>
      <strong>{t("Important:")}</strong> {children}
    </div>
  );
}
