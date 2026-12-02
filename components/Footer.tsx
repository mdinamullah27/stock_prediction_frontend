import { getTranslations } from "@/lib/locale-server";
import Link from "next/link";
import { IconBrain, IconPhone } from "./Icons";

export async function Footer() {
  const t = await getTranslations();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="cols">
          <div>
            <Link href="/" className="brand" aria-label={t("StrokeAware home")}>
              <span className="brand-mark" aria-hidden="true"><IconBrain width={21} height={21} /></span>
              <strong className="brand-name">StrokeAware</strong>
            </Link>
            <p>{t("Plain-language stroke education for patients, families and healthcare professionals.")}</p>
          </div>
          <nav aria-label={t("Footer navigation")}>
            <h2>{t("Explore")}</h2>
            <ul>
              <li><Link href="/">{t("Home")}</Link></li>
              <li><Link href="/information">{t("Stroke Information")}</Link></li>
              <li><Link href="/prevention">{t("Prevention & Recovery")}</Link></li>
              <li><Link href="/assistant">{t("AI Assistant & Image Analysis")}</Link></li>
            </ul>
          </nav>
          <div className="footer-call">
            <h2>{t("Emergency help")}</h2>
            <p>{t("Suspected stroke? Call emergency services immediately.")}</p>
            <a href="tel:999" className="btn btn-danger btn-sm"><IconPhone width={16} height={16} />{" "}{t("Call 999 in Bangladesh")}</a>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} StrokeAware</span>
          <span>{t("Educational information only. The AI tools are experimental and never provide a diagnosis.")}</span>
        </div>
      </div>
    </footer>
  );
}
