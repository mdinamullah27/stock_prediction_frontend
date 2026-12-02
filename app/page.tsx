import { getTranslations } from "@/lib/locale-server";
import { fastPhotos, StepPhoto } from "@/components/StepPhoto";
import Link from "next/link";
import {
  IconActivity,
  IconAlert,
  IconArrow,
  IconBook,
  IconChat,
  IconClock,
  IconHeart,
  IconImage,
  IconShield,
  IconStethoscope,
} from "@/components/Icons";
import { EmergencyBanner, Section } from "@/components/Ui";
import { EditorialImage } from "@/components/EditorialImage";
import awareness from "@/public/editorial/stroke-awareness.webp";

export default async function HomePage() {
  const t = await getTranslations();
  return (
    <>
      <section className="hero">
        <div className="container inner">
          <div className="hero-copy">
            <span className="eyebrow"><IconActivity width={16} height={16} />{" "}{t("Stroke awareness")}</span>
            <h1>{t("Know the signs.")}<br /> <span className="accent">{t("Save a life.")}</span></h1>
            <p className="lead">
              {t("Recognise a stroke, know what to do in an emergency, and learn how to lower your risk. Every minute matters.")}
            </p>
            <div className="cta-row">
              <Link href="#fast" className="btn btn-primary btn-lg">
                {t("Learn the FAST signs")}{" "}
<IconArrow width={18} height={18} />
              </Link>
              <Link href="/assistant" className="btn btn-outline btn-lg">
                <IconChat width={18} height={18} />{" "}{t("Ask the AI assistant")}
              </Link>
            </div>
          </div>
          <EditorialImage image={awareness} alt={t("An older woman talking with her adult daughter at home")} />
        </div>
      </section>

      {/* ---------------------------------------------------------- FAST */}
      <Section
        id="fast"
        kicker={t("Recognise a stroke")}
        title={t("Think FAST. Act immediately.")}
        intro={t("Stroke symptoms start suddenly. Even if they seem mild or they go away, treat it as an emergency. F.A.S.T. is the simplest way to recognise one:")}
      >
        <div className="fast-grid">
          <div className="fast-card">
            <StepPhoto photo={fastPhotos.face} />
            <div className="letter">F</div>
            <h3>{t("Face")}</h3>
            <p>
              {t("Has the face drooped on one side? Ask the person to smile — does one side sag?")}
            </p>
          </div>
          <div className="fast-card">
            <StepPhoto photo={fastPhotos.arms} />
            <div className="letter">A</div>
            <h3>{t("Arms")}</h3>
            <p>
              {t("Can they raise both arms? Does one arm drift downward or feel weak or numb?")}
            </p>
          </div>
          <div className="fast-card">
            <StepPhoto photo={fastPhotos.speech} />
            <div className="letter">S</div>
            <h3>{t("Speech")}</h3>
            <p>
              {t("Is speech slurred, strange, or hard to understand? Can they repeat a simple sentence?")}
            </p>
          </div>
          <div className="fast-card hot">
            <StepPhoto photo={fastPhotos.time} />
            <div className="letter">T</div>
            <h3>{t("Time")}</h3>
            <p>
              {t("Time to call emergency services immediately. Note when symptoms were last normal.")}
            </p>
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: 24 }}>
          <div className="card">
            <h3>
              <span className="icon-bubble amber">
                <IconAlert width={19} height={19} />
              </span>
              {t("Other sudden signs")}
            </h3>
            <ul style={{ marginBottom: 0 }}>
              <li>{t("Sudden trouble seeing in one or both eyes")}</li>
              <li>{t("Sudden trouble walking, dizziness, or loss of balance")}</li>
              <li>{t("Sudden severe headache with no known cause")}</li>
              <li>{t("Sudden confusion or trouble understanding")}</li>
            </ul>
          </div>
          <div className="card">
            <h3>
              <span className="icon-bubble red">
                <IconClock width={19} height={19} />
              </span>
              {t("Act within minutes")}
            </h3>
            <p>
              {t("About 1.9 million brain cells die every minute without blood flow. The faster treatment starts, the more brain can be saved — and the better the chances of walking, talking, and living independently again.")}
            </p>
          </div>
          <div className="card">
            <h3>
              <span className="icon-bubble teal">
                <IconStethoscope width={19} height={19} />
              </span>
              {t("Even “mini-strokes” count")}
            </h3>
            <p>
              {t("Symptoms that fully resolve within minutes (a TIA) are still an emergency. Get the same-day medical assessment — it is one of the strongest warnings that a full stroke is coming.")}
            </p>
          </div>
        </div>
      </Section>

      {/* --------------------------------------------------- what is it */}
      <Section
        alt
        kicker={t("Basics")}
        title={t("What is a brain stroke?")}
        intro={t("A stroke is a medical emergency in which the brain is deprived of oxygen, or bleeds into itself. Brain cells begin to die within minutes — but prompt treatment can limit the damage.")}
      >
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div>
            <p>
              {t("Every second, your brain needs a steady supply of blood carrying oxygen and nutrients. When that supply is interrupted,")}{" "}
              <strong>{t("ischaemic stroke")}</strong>{" "}{t("(a blocked vessel, about 8 in 10 strokes) — or when a weakened vessel bursts,")}{" "}
              <strong>{t("haemorrhagic stroke")}</strong>{" "}{t("(a bleed, about 2 in 10) — the affected brain area stops working.")}
            </p>
            <p>
              {t("Symptoms appear suddenly: a drooping face, a weak arm, trouble speaking, sudden vision loss, or a severe headache. The part of the body controlled by the damaged area is affected — which is why stroke symptoms vary from person to person.")}
            </p>
            <p style={{ marginBottom: 0 }}>
              {t("A brief episode with full recovery, called a")}{" "}
              <strong>{t("transient ischaemic attack (TIA)")}</strong>{" "}{t("or “mini-stroke”, is a serious warning: without investigation, the risk of a full stroke in the following days and weeks is high. Seek urgent medical evaluation.")}
            </p>
          </div>
          <div className="grid-2" style={{ gap: 14 }}>
            <div className="stat-card">
              <div className="num">{t("2nd")}</div>
              <div className="lbl">
                {t("leading cause of death worldwide (WHO)")}
              </div>
            </div>
            <div className="stat-card">
              <div className="num">{t("1 in 4")}</div>
              <div className="lbl">
                {t("adults over 25 will have a stroke in their lifetime (WHO)")}
              </div>
            </div>
            <div className="stat-card">
              <div className="num">{t("15M+")}</div>
              <div className="lbl">{t("strokes occur worldwide each year")}</div>
            </div>
            <div className="stat-card">
              <div className="num">{t("80%")}</div>
              <div className="lbl">
                {t("of premature strokes may be preventable by managing risk factors")}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------- emergency box */}
      <Section alt kicker={t("Emergency")} title={t("If you suspect a stroke, do this now")}>
        <div>
          <EmergencyBanner />
        </div>
        <div className="note danger" style={{ marginTop: 18 }}>
          <strong>{t("Do not wait.")}</strong>{" "}{t("Do not wait for symptoms to pass, do not drive the person to hospital yourself, and do not wait for an AI chat answer or an image analysis result. Stroke treatments such as clot-busting medicine only work within a strict time window that starts counting from the moment symptoms began.")}
        </div>
      </Section>

      {/* ------------------------------------------------------ nav cards */}
      <Section kicker={t("Explore")} title={t("Where would you like to go?")}>
        <div className="nav-cards">
          <Link href="/information" className="nav-card">
            <h3>
              {t("Stroke Information")}
              <IconArrow width={18} height={18} />
            </h3>
            <p>
              {t("Types of stroke, symptoms, risk factors, what happens in the brain, what to do — and what not to do — and why emergency care is essential.")}
            </p>
            <span className="card-link">
              <IconBook width={17} height={17} />{" "}{t("Read the guide")}
            </span>
          </Link>
          <Link href="/prevention" className="nav-card">
            <h3>
              {t("Prevention & Recovery")}
              <IconArrow width={18} height={18} />
            </h3>
            <p>
              {t("Blood pressure, diabetes and cholesterol control, healthy habits, rehabilitation after stroke, and how families can help.")}
            </p>
            <span className="card-link">
              <IconShield width={17} height={17} />{" "}{t("Stay prevention-minded")}
            </span>
          </Link>
          <Link href="/assistant" className="nav-card">
            <h3>
              {t("AI Assistant & Image Analysis")}
              <IconArrow width={18} height={18} />
            </h3>
            <p>
              {t("Ask questions about stroke in plain language, or upload a CT/MRI brain image for an experimental AI-assisted analysis (never a diagnosis).")}
            </p>
            <span className="card-link">
              <IconImage width={17} height={17} />{" "}{t("Open the assistant")}
            </span>
          </Link>
        </div>
      </Section>

      {/* --------------------------------------------------- bottom strip */}
      <Section alt kicker={t("Why it matters")} title={t("Prevention, recovery, action")}>
        <div className="grid-3">
          <div className="card" style={{ textAlign: "center" }}>
            <span className="icon-bubble" style={{ margin: "0 auto 12px" }}>
              <IconHeart width={19} height={19} />
            </span>
            <h3 style={{ justifyContent: "center" }}>{t("Prevention works")}</h3>
            <p style={{ fontSize: "0.93rem", margin: 0 }}>
              {t("Managing blood pressure, quitting smoking, staying active and eating well can prevent most strokes.")}
            </p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <span className="icon-bubble teal" style={{ margin: "0 auto 12px" }}>
              <IconActivity width={19} height={19} />
            </span>
            <h3 style={{ justifyContent: "center" }}>{t("Recovery is possible")}</h3>
            <p style={{ fontSize: "0.93rem", margin: 0 }}>
              {t("The brain can relearn. Rehabilitation — physical, occupational and speech therapy — helps people regain independence.")}
            </p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <span className="icon-bubble amber" style={{ margin: "0 auto 12px" }}>
              <IconAlert width={19} height={19} />
            </span>
            <h3 style={{ justifyContent: "center" }}>{t("When in doubt, call")}</h3>
            <p style={{ fontSize: "0.93rem", margin: 0 }}>
              {t("It is always better to call emergency services for a false alarm than to delay a real stroke.")}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
