import Link from "next/link";
import type { ReactNode } from "react";
import { IconAlert, IconArrow, IconPhone } from "./Icons";

export function PageHead({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-head">
      <div className="container">
        <div className="kicker">{kicker}</div>
        <h1>{title}</h1>
        {children ? <div className="intro">{children}</div> : null}
      </div>
    </div>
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
      <div className="container">
        {kicker && <div className="kicker">{kicker}</div>}
        {title && <h2>{title}</h2>}
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function EmergencyBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div className="emergency" role="alert">
      <h2 style={{ fontSize: compact ? "clamp(1.1rem, 2vw, 1.3rem)" : undefined }}>
        <IconAlert width={22} height={22} />
        Suspected stroke? Call emergency services immediately.
      </h2>
      <p style={{ margin: 0, color: "var(--red-dark)" }}>
        Stroke treatment only works in a hospital, and every minute counts.
        Call <strong>999</strong> (Bangladesh’s national emergency number
        — police, fire and ambulance) now —{" "}
        <strong>do not wait</strong> to see if symptoms improve, and do not wait
        for chatbot answers or image analysis.
      </p>
      {!compact && (
        <div className="steps">
          <div className="step">
            <strong>
              <span className="n">1</span>
              Call now
            </strong>
            Dial your local emergency number. Do not drive the person yourself —
            an ambulance starts treatment on the way.
          </div>
          <div className="step">
            <strong>
              <span className="n">2</span>
              Note the time
            </strong>
            Write down when symptoms were last normal. This decides which
            treatments are possible.
          </div>
          <div className="step">
            <strong>
              <span className="n">3</span>
              Stay with them
            </strong>
            Keep the person calm and safe, loosen tight clothing, and be ready
            to tell responders what happened.
          </div>
        </div>
      )}
      <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link href="/information#what-to-do" className="btn btn-danger btn-sm">
          <IconPhone width={16} height={16} />
          Full emergency guide
        </Link>
        <Link href="/information" className="btn btn-outline btn-sm">
          Learn the warning signs
          <IconArrow width={16} height={16} />
        </Link>
      </div>
    </div>
  );
}

export function SafetyNote({ children }: { children: ReactNode }) {
  return (
    <div className="note warn" role="note" style={{ marginTop: 24 }}>
      <strong>Important:</strong> {children}
    </div>
  );
}
