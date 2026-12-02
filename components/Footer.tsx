import Link from "next/link";
import { IconBrain, IconPhone } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="cols">
          <div>
            <Link href="/" className="brand" aria-label="StrokeAware home">
              <span className="brand-mark" aria-hidden="true"><IconBrain width={21} height={21} /></span>
              <strong className="brand-name">StrokeAware</strong>
            </Link>
            <p>Plain-language stroke education for patients, families and healthcare professionals.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/information">Stroke Information</Link></li>
              <li><Link href="/prevention">Prevention &amp; Recovery</Link></li>
              <li><Link href="/assistant">AI Assistant &amp; Image Analysis</Link></li>
            </ul>
          </nav>
          <div className="footer-call">
            <h2>Emergency help</h2>
            <p>Suspected stroke? Call emergency services immediately.</p>
            <a href="tel:999" className="btn btn-danger btn-sm"><IconPhone width={16} height={16} /> Call 999 in Bangladesh</a>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} StrokeAware</span>
          <span>Educational information only. The AI tools are experimental and never provide a diagnosis.</span>
        </div>
      </div>
    </footer>
  );
}
