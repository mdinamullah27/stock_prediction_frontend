import Link from "next/link";
import { IconBrain, IconPhone } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="cols">
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #2f74ea, #0d9488)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 6px 14px -8px rgba(37,99,235,.7)",
                }}
              >
                <IconBrain width={19} height={19} />
              </span>
              <strong style={{ color: "var(--ink)", fontSize: "1.02rem", letterSpacing: "-0.02em" }}>
                StrokeAware
              </strong>
            </div>
            <p style={{ maxWidth: "38ch" }}>
              A plain-language brain stroke awareness platform for the general
              public and healthcare professionals: warning signs, prevention,
              emergency guidance, recovery — plus an experimental AI assistant
              and brain image analysis tool.
            </p>
            <p style={{ fontSize: "0.8rem", margin: 0 }}>
              Educational information only. Not a medical device. Not a
              substitute for professional medical advice.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/information">Stroke Information</Link>
              </li>
              <li>
                <Link href="/prevention">Prevention &amp; Recovery</Link>
              </li>
              <li>
                <Link href="/assistant">AI Assistant &amp; Image Analysis</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Emergency</h4>
            <p style={{ display: "flex", gap: 9, alignItems: "flex-start", margin: 0 }}>
              <span style={{ color: "var(--red)", flex: "none", marginTop: 3 }}>
                <IconPhone width={17} height={17} />
              </span>
              <span>
                Suspected stroke?{" "}
                <strong style={{ color: "var(--red-dark)" }}>
                  Call emergency services now
                </strong>{" "}
                — call <strong>999</strong> anywhere in Bangladesh (199 for
                ambulance & fire). Do not wait for chatbot answers or image
                analysis.
              </span>
            </p>
          </div>
        </div>
        <div className="legal">
          © {new Date().getFullYear()} StrokeAware · Educational information
          about stroke. The AI assistant and image analysis are experimental and
          never provide a diagnosis. Always consult a qualified healthcare
          professional.
        </div>
      </div>
    </footer>
  );
}
