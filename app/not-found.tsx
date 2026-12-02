import { getTranslations } from "@/lib/locale-server";
import Link from "next/link";
import { EditorialImage } from "@/components/EditorialImage";
import awareness from "@/public/editorial/stroke-awareness.webp";
import { IconArrow } from "@/components/Icons";
import { PageHead } from "@/components/Ui";

export default async function NotFound() {
  const t = await getTranslations();
  return (
    <PageHead
      kicker={t("Page not found")}
      title={t("This page is unavailable")}
      media={<EditorialImage image={awareness} alt="" />}
    >
      <p>{t("The address may have changed. You can continue from the home page or open the stroke guide.")}</p>
      <div className="cta-row">
        <Link href="/" className="btn btn-primary">{t("Back to home")}{" "}<IconArrow width={16} height={16} /></Link>
        <Link href="/information" className="btn btn-outline">{t("Open the stroke guide")}</Link>
      </div>
    </PageHead>
  );
}
