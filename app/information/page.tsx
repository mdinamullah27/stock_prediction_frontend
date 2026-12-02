import { getLocale, getTranslations } from "@/lib/locale-server";
import { fastPhotos, StepPhoto } from "@/components/StepPhoto";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialImage } from "@/components/EditorialImage";
import consultation from "@/public/editorial/stroke-consultation.webp";
import {
  IconAlert,
  IconArrow,
  IconCheck,
  IconClock,
  IconHeart,
  IconPhone,
  IconShield,
  IconX,
} from "@/components/Icons";
import { EmergencyBanner, EmergencySteps, PageHead, SafetyNote, Section } from "@/components/Ui";

const TOPICS = [
  { id: "basics", label: "The basics" },
  { id: "types", label: "Types" },
  { id: "warning-signs", label: "Warning signs" },
  { id: "risk", label: "Risk factors" },
  { id: "what-to-do", label: "Emergency steps" },
  { id: "hospital", label: "Hospital care" },
];

const metadata: Metadata = {
  title: "Stroke Information",
  description:
    "Types of stroke, warning signs, risk factors, what happens in the brain, and what to do in an emergency — clear, plain-language guidance.",
};

export async function generateMetadata(): Promise<Metadata> {
  return (await getLocale()) === "bn" ? {
    title: "স্ট্রোক সম্পর্কে তথ্য",
    description: "সহজ ভাষায় স্ট্রোকের ধরন, লক্ষণ, ঝুঁকি, মস্তিষ্কে কী ঘটে ও জরুরি অবস্থায় কী করতে হবে জানুন।",
  } : metadata;
}

export default async function InformationPage() {
  const t = await getTranslations();
  return (
    <>
      <PageHead
        kicker={t("Stroke Information")}
        title={t("Understanding stroke")}
        topics={TOPICS.map(({ id, label }) => ({ id, label: t(label) }))}
        media={<EditorialImage image={consultation} alt={t("A physician talking with an older adult during a consultation")} />}
      >
        {t("Stroke is one of the leading causes of death and disability worldwide, yet many people cannot name a single warning sign. This guide covers what a stroke is, the two main types, how to recognise one, who is at risk, and exactly what to do in an emergency.")}
      </PageHead>

      <div className="container" style={{ paddingTop: 32 }}>
        <EmergencyBanner compact />
      </div>

      {/* ------------------------------------------------------ what is it */}
      <Section
        id="basics"
        alt
        kicker={t("The basics")}
        title={t("What happens in the brain during a stroke?")}
      >
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div>
            <p>
              {t("Your brain is fed by a network of blood vessels. Every second it needs oxygen-rich blood to keep trillions of connections working — controlling movement, speech, vision, memory and every organ in your body.")}
            </p>
            <p>
              {t("A stroke occurs when this supply is interrupted (an")}{" "}
              <strong>{t("ischaemic stroke")}</strong>{t(", caused by a clot) or when a weakened blood vessel bursts and bleeds (a")}{" "}
              <strong>{t("haemorrhagic stroke")}</strong>{t("). Either way, the brain cells in the affected region are starved of oxygen and begin to die — rapidly. Without blood flow, roughly 1.9 million neurons die every minute.")}
            </p>
            <p style={{ marginBottom: 0 }}>
              {t("That is why stroke is called a")}{" "}
              <em>{t("brain attack")}</em>{t(": just as a heart attack needs immediate treatment, so does a stroke. The sooner blood flow is restored (or the bleeding controlled), the more brain tissue survives and the better the chances of recovery.")}
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>
              <span className="icon-bubble">
                <IconClock width={19} height={19} />
              </span>
              {t("Time is brain")}
            </h3>
            <p style={{ fontSize: "0.95rem" }}>
              {t("“Time is brain” is more than a slogan. Clot-busting treatment and clot-removal procedures only work within strict time windows — often only a few hours from when symptoms began. Every minute of delay costs brain tissue and long-term independence.")}
            </p>
            <p style={{ fontSize: "0.95rem", marginBottom: 0 }}>
              {t("Record the")}{" "}
              <strong>{t("exact time symptoms were first noticed")}</strong>{" "}
              {t("(or the last time the person was known to be normal). This single piece of information can decide which life-saving treatments are possible.")}
            </p>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------- types */}
      <Section
        id="types"
        kicker={t("Types")}
        title={t("The two main types of stroke")}
        intro={t("The type determines the treatment. Doctors usually confirm the type with brain imaging (CT or MRI) — which is why emergency transport to a hospital matters.")}
      >
        <div className="grid-2">
          <div className="card">
            <h3>
              <span className="icon-bubble">
                <IconShield width={19} height={19} />
              </span>
              {t("Ischaemic stroke — about 8 in 10")}
            </h3>
            <p>
              {t("A blood clot or fatty plaque blocks an artery supplying the brain. The blocked area stops receiving oxygen and symptoms begin immediately.")}
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>{t("Treatment:")}</strong>{" "}{t("clot-busting medicine (thrombolysis) and, in selected cases, mechanical clot removal (thrombectomy) — both time-critical. Prevention focuses on blood pressure, cholesterol, diabetes, smoking and atrial fibrillation (an irregular heartbeat that can form clots).")}
            </p>
          </div>
          <div className="card">
            <h3>
              <span className="icon-bubble red">
                <IconAlert width={19} height={19} />
              </span>
              {t("Haemorrhagic stroke — about 2 in 10")}
            </h3>
            <p>
              {t("A weakened blood vessel (for example from long-term high blood pressure) bursts, bleeding into or around the brain. The leaked blood irritates and compresses brain tissue.")}
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>{t("Treatment:")}</strong>{" "}{t("controlling blood pressure, stopping bleeding, and sometimes surgery to relieve pressure. Prevention centres on keeping blood pressure well controlled and avoiding blood thinners when they are not appropriate.")}
            </p>
          </div>
        </div>

        {/* responsive comparison table */}
        <div style={{ marginTop: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 10,
              flexWrap: "wrap",
            }}
          >
            <h3 style={{ margin: 0 }}>{t("At a glance")}</h3>
            <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
              {t("Swipe horizontally on small screens")}
            </span>
          </div>
          <div className="table-wrap" tabIndex={0} role="region" aria-label={t("Comparison of stroke types")}>
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">{t("Feature")}</th>
                  <th scope="col">{t("Ischaemic")}</th>
                  <th scope="col">{t("Haemorrhagic")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{t("Share of strokes")}</th>
                  <td>{t("About 8 in 10")}</td>
                  <td>{t("About 2 in 10")}</td>
                </tr>
                <tr>
                  <th scope="row">{t("What happens")}</th>
                  <td>{t("A clot blocks blood flow to part of the brain")}</td>
                  <td>{t("A weakened vessel bursts and bleeds into the brain")}</td>
                </tr>
                <tr>
                  <th scope="row">{t("Typical cause")}</th>
                  <td>{t("Plaque, or a clot travelling from the heart (e.g. atrial fibrillation)")}</td>
                  <td>{t("Long-term high blood pressure, weakened vessel walls")}</td>
                </tr>
                <tr>
                  <th scope="row">{t("Emergency treatment")}</th>
                  <td>{t("Clot-busting medicine and/or mechanical clot removal (time-critical)")}</td>
                  <td>{t("Blood-pressure control, stopping the bleed, sometimes surgery")}</td>
                </tr>
                <tr>
                  <th scope="row">{t("Key prevention")}</th>
                  <td>{t("Blood pressure, cholesterol, diabetes, smoking, atrial fibrillation")}</td>
                  <td>{t("Keeping blood pressure consistently controlled")}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="card" style={{ marginTop: 18, background: "var(--brand-soft)", borderColor: "var(--brand-soft-2)" }}>
          <h3 style={{ marginTop: 0 }}>
            {t("Transient ischaemic attack (TIA) — the warning stroke")}
          </h3>
          <p style={{ marginBottom: 0 }}>
            {t("A TIA is a temporary blockage: symptoms appear suddenly (drooping face, weak arm, slurred speech, vision loss) but fully resolve, usually within minutes, and leave no lasting damage. It is NOT harmless. A TIA is a medical emergency — a major warning that a full stroke may follow within days or weeks. Same-day medical assessment and treatment of the underlying risk factors can prevent that stroke.")}
          </p>
        </div>
      </Section>

      {/* ------------------------------------------------------ symptoms */}
      <Section
        id="warning-signs"
        alt
        kicker={t("Recognition")}
        title={t("Warning signs and symptoms")}
        intro={t("Symptoms start suddenly and without warning. They depend on which part of the brain is affected, so they vary — but these are the most common:")}
      >
        <div className="fast-grid">
          <div className="fast-card">
            <StepPhoto photo={fastPhotos.face} />
            <div className="letter">F</div>
            <h3>{t("Face drooping")}</h3>
            <p>
              {t("One side of the face sags or feels numb. Ask the person to smile — the smile looks uneven.")}
            </p>
          </div>
          <div className="fast-card">
            <StepPhoto photo={fastPhotos.arms} />
            <div className="letter">A</div>
            <h3>{t("Arm weakness")}</h3>
            <p>
              {t("One arm feels weak or numb. Ask them to raise both arms — one drifts downward.")}
            </p>
          </div>
          <div className="fast-card">
            <StepPhoto photo={fastPhotos.speech} />
            <div className="letter">S</div>
            <h3>{t("Speech difficulty")}</h3>
            <p>
              {t("Speech is slurred, words come out wrong, or they cannot understand you. They may struggle to repeat a simple sentence.")}
            </p>
          </div>
          <div className="fast-card hot">
            <StepPhoto photo={fastPhotos.time} />
            <div className="letter">T</div>
            <h3>{t("Time to act")}</h3>
            <p>
              {t("If you observe ANY of these — even briefly — call emergency services immediately and note the time.")}
            </p>
          </div>
        </div>

        <div className="grid-2" style={{ marginTop: 24 }}>
          <div className="card">
            <h3>
              <span className="icon-bubble amber">
                <IconAlert width={19} height={19} />
              </span>
              {t("Other possible signs")}
            </h3>
            <ul style={{ marginBottom: 0 }}>
              <li>{t("Sudden numbness or weakness of the face, arm or leg — especially on one side")}</li>
              <li>{t("Sudden confusion, trouble understanding speech")}</li>
              <li>{t("Sudden trouble seeing in one or both eyes (blurred, dark, or double vision)")}</li>
              <li>{t("Sudden trouble walking, dizziness, loss of balance or coordination")}</li>
              <li>{t("Sudden severe headache — “the worst headache of my life” — with no known cause")}</li>
              <li>{t("Sudden nausea or vomiting with the headache")}</li>
            </ul>
          </div>
          <div className="card">
            <h3>
              <span className="icon-bubble teal">
                <IconHeart width={19} height={19} />
              </span>
              {t("Signs may be subtle")}
            </h3>
            <p>
              {t("Not every stroke looks dramatic. Symptoms can be mild, come and go, or affect only one small area (for example, sudden trouble with one hand, or a sudden “window” in the vision).")}
            </p>
            <p>
              {t("Women, older adults and people with diabetes may have less typical symptoms — sudden confusion, general weakness, or fainting rather than classic face-arm-speech signs.")}
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>{t("If you are unsure, treat it as a stroke anyway.")}</strong>{" "}
              {t("Emergency teams would much rather see a false alarm than a missed stroke. Never wait to see if symptoms improve.")}
            </p>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------- risk factors */}
      <Section
        id="risk"
        kicker={t("Risk factors")}
        title={t("Who is at risk?")}
        intro={t("Some risks you cannot change — but many you can. Knowing both helps you and your doctor act early.")}
      >
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>
              {t("Cannot change:")}{" "}
              <span style={{ color: "var(--muted)", fontWeight: 600 }}>
                {t("be aware, be screened")}
              </span>
            </h3>
            <ul style={{ marginBottom: 0 }}>
              <li><strong>{t("Age:")}</strong>{" "}{t("risk rises steadily after 55, and doubles each decade thereafter")}</li>
              <li><strong>{t("Family history:")}</strong>{" "}{t("a parent or sibling who had a stroke raises your risk")}</li>
              <li><strong>{t("Previous stroke or TIA:")}</strong>{" "}{t("the strongest predictor of another stroke")}</li>
              <li><strong>{t("Sex:")}</strong>{" "}{t("slightly more men have strokes, but more women die from them")}</li>
              <li><strong>{t("Ethnicity:")}</strong>{" "}{t("some communities have higher rates (often tied to blood pressure and diabetes prevalence)")}</li>
            </ul>
          </div>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>
              {t("Can change:")}{" "}
              <span style={{ color: "var(--brand)", fontWeight: 600 }}>
                {t("your prevention targets")}
              </span>
            </h3>
            <ul style={{ marginBottom: 0 }}>
              <li><strong>{t("High blood pressure")}</strong>{" "}{t("— the single biggest cause worldwide")}</li>
              <li><strong>{t("Smoking")}</strong>{" "}{t("— damages vessels and doubles stroke risk")}</li>
              <li><strong>{t("Diabetes")}</strong>{" "}{t("— accelerates artery damage")}</li>
              <li><strong>{t("High cholesterol")}</strong>{" "}{t("— promotes plaque that can block brain arteries")}</li>
              <li><strong>{t("Obesity, physical inactivity, heavy alcohol use")}</strong></li>
              <li><strong>{t("Atrial fibrillation")}</strong>{" "}{t("— an irregular heartbeat that forms clots (often silent; ask your doctor about pulse checks)")}</li>
            </ul>
          </div>
        </div>
        <div className="note info" style={{ marginTop: 20 }}>
          {t("Most strokes are preventable. Managing blood pressure alone can prevent a large share of strokes worldwide. See")}{" "}
          <Link href="/prevention" style={{ fontWeight: 650 }}>
            {t("Prevention & Recovery")}
          </Link>{" "}
          {t("for a practical plan.")}
        </div>
      </Section>

      {/* --------------------------------------------------- emergency do/don't */}
      <Section
        id="what-to-do"
        alt
        kicker={t("Emergency")}
        title={t("What to do — and what not to do")}
      >
        <a href="tel:999" className="btn btn-danger">
          <IconPhone width={17} height={17} />{" "}{t("Call 999 in Bangladesh")}
        </a>
        <EmergencySteps />
        <div className="do-dont illustrated-followup">
          <div className="panel do">
            <h3>
              <span
                className="icon-bubble teal"
                style={{ background: "#fff", color: "var(--teal)" }}
              >
                <IconCheck width={19} height={19} />
              </span>
              {t("DO")}
            </h3>
            <ul>
              <li>
                <strong>{t("Call emergency services immediately")}</strong>{" "}{t("— dial")}{" "}
                <strong>{t("999")}</strong>{t(", Bangladesh’s national emergency number (199 for ambulance & fire). Say the word “stroke”.")}
              </li>
              <li>
                <strong>{t("Note the time")}</strong>{" "}{t("symptoms were last normal, or when they started. Write it down.")}
              </li>
              <li>
                <strong>{t("Stay with the person")}</strong>{" "}{t("and keep them calm, comfortable and safe (lying on their side if drowsy).")}
              </li>
              <li>
                <strong>{t("Loosen tight clothing")}</strong>{" "}{t("(collar, belt) and turn off distractions so they can hear responders.")}
              </li>
              <li>
                <strong>{t("Be ready to describe")}</strong>{" "}{t("what you saw, the time it started, their medications, allergies and medical history.")}
              </li>
              <li>
                <strong>{t("Follow up on TIAs the same day")}</strong>{" "}{t("— a transient attack still needs urgent evaluation.")}
              </li>
            </ul>
          </div>
          <div className="panel dont">
            <h3>
              <span
                className="icon-bubble red"
                style={{ background: "#fff", color: "var(--red)" }}
              >
                <IconX width={19} height={19} />
              </span>
              {t("DO NOT")}
            </h3>
            <ul>
              <li>
                <strong>{t("Do not wait")}</strong>{" "}{t("to see if symptoms pass, do not “sleep it off”, and do not wait for an appointment.")}
              </li>
              <li>
                <strong>{t("Do not drive")}</strong>{" "}{t("the person yourself — an ambulance can begin treatment on the way and route to the right hospital.")}
              </li>
              <li>
                <strong>{t("Do not give food, drink or medicine")}</strong>{" "}{t("by mouth — swallowing may be impaired and aspiration is dangerous.")}
              </li>
              <li>
                <strong>{t("Do not try home remedies")}</strong>{" "}{t("or alternative treatments — they waste critical time.")}
              </li>
              <li>
                <strong>{t("Do not rely on this website, an AI chatbot or image analysis")}
</strong>{" "}{t("to confirm a stroke. Only a hospital can diagnose it.")}
              </li>
              <li>
                <strong>{t("Do not ignore a TIA")}</strong>{" "}{t("because symptoms went away.")}
              </li>
            </ul>
          </div>
        </div>

        <div className="emergency" style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: "clamp(1.1rem, 2vw, 1.3rem)" }}>
            <IconPhone width={20} height={20} />
            {t("When in doubt, call. It is always better to be safe.")}
          </h2>
          <p style={{ margin: 0, color: "var(--red-dark)" }}>
            {t("A false alarm costs you an hour. A missed stroke can cost a life or a lifetime of independence.")}
          </p>
        </div>
      </Section>

      {/* ----------------------------------------------------- after stroke */}
      <Section
        id="hospital"
        kicker={t("After the emergency")}
        title={t("What happens in the hospital")}
        intro={t("Knowing what to expect can reduce fear for patients and families.")}
      >
        <div className="grid-3">
          <div className="card">
            <StepPhoto photo={{ name: "care-imaging", alt: t("A radiology team with a patient in a CT scanner room") }} />
            <h3>
              <span className="icon-bubble">
                <IconArrow width={19} height={19} />
              </span>
              {t("1 · Confirm the type")}
            </h3>
            <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>
              {t("A CT or MRI scan shows whether the stroke is caused by a clot or a bleed — this decides the treatment. Blood tests, heart monitoring and vessel imaging often follow.")}
            </p>
          </div>
          <div className="card">
            <StepPhoto photo={{ name: "care-ward", alt: t("A physician speaking with a patient and family in a hospital ward") }} />
            <h3>
              <span className="icon-bubble teal">
                <IconShield width={19} height={19} />
              </span>
              {t("2 · Treat and protect")}
            </h3>
            <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>
              {t("Clot-busting medicine or clot removal for ischaemic strokes; blood-pressure control and possibly surgery for bleeds. The team also prevents complications such as pneumonia, blood clots in the legs, and pressure sores.")}
            </p>
          </div>
          <div className="card">
            <StepPhoto photo={{ name: "care-therapy", alt: t("A therapist supporting a seated patient during arm practice") }} />
            <h3>
              <span className="icon-bubble amber">
                <IconHeart width={19} height={19} />
              </span>
              {t("3 · Rehabilitate")}
            </h3>
            <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>
              {t("Physical, occupational and speech therapy start early — often within days. The goal is maximum independence: walking, dressing, eating, speaking and returning to work or daily life.")}
            </p>
          </div>
        </div>

        <SafetyNote>
          {t("This page is educational information about stroke for the general public and healthcare professionals. It is not a medical device and does not diagnose or treat anything. Always follow the advice of qualified healthcare professionals for your specific situation.")}
        </SafetyNote>
      </Section>
    </>
  );
}
