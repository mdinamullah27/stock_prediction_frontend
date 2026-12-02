import Link from "next/link";
import { EditorialImage } from "@/components/EditorialImage";
import awareness from "@/public/editorial/stroke-awareness.webp";
import { IconArrow } from "@/components/Icons";
import { PageHead } from "@/components/Ui";

export default function NotFound() {
  return (
    <PageHead
      kicker="Page not found"
      title="This page is unavailable"
      media={<EditorialImage image={awareness} alt="" />}
    >
      <p>The address may have changed. You can continue from the home page or open the stroke guide.</p>
      <div className="cta-row">
        <Link href="/" className="btn btn-primary">Back to home <IconArrow width={16} height={16} /></Link>
        <Link href="/information" className="btn btn-outline">Open the stroke guide</Link>
      </div>
    </PageHead>
  );
}
