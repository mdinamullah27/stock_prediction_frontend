import { getLocale, getTranslations } from "@/lib/locale-server";
import { StepPhoto } from "@/components/StepPhoto";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialImage } from "@/components/EditorialImage";
import recovery from "@/public/editorial/stroke-recovery.webp";
import {
  IconActivity,
  IconAlert,
  IconCheck,
  IconDroplet,
  IconHeart,
  IconLeaf,
  IconShield,
  IconX,
} from "@/components/Icons";
import { EmergencyBanner, PageHead, SafetyNote, Section } from "@/components/Ui";

const TOPICS = [
  { id: "checklist", label: "Prevention checklist" },
  { id: "recovery", label: "Rehabilitation" },
  { id: "follow-up", label: "Long-term follow-up" },
];

const metadata: Metadata = {
  title: "Prevention & Recovery",
  description:
    "Practical stroke prevention: blood pressure, diabetes, cholesterol, smoking, alcohol, weight and atrial fibrillation — plus rehabilitation and recovery guidance.",
};

export async function generateMetadata(): Promise<Metadata> {
  return (await getLocale()) === "bn" ? {
    title: "প্রতিরোধ ও পুনর্বাসন",
    description: "স্ট্রোকের ঝুঁকি কমানো, পুনর্বাসন ও সুস্থ হয়ে ওঠার ব্যবহারিক নির্দেশনা।",
  } : metadata;
}

export default async function PreventionPage() {
  const t = await getTranslations();
  return (
    <>
      <PageHead
        kicker={t("Prevention & Recovery")}
        title={t("Preventing stroke. Rebuilding after it.")}
        topics={TOPICS.map(({ id, label }) => ({ id, label: t(label) }))}
        media={<EditorialImage image={recovery} alt={t("A physiotherapist guiding a seated patient through an arm movement")} />}
      >
        {t("Up to 80% of premature strokes may be preventable by controlling a handful of risk factors. If a stroke has already happened, organised rehabilitation gives the brain its best chance to relearn and regain independence. This page is your practical checklist — for patients, families and clinicians alike.")}
      </PageHead>

      <div className="container" style={{ paddingTop: 32 }}>
        <EmergencyBanner compact />
      </div>

      {/* -------------------------------------------------- prevention */}
      <Section
        id="checklist"
        alt
        kicker={t("Prevention")}
        title={t("Your prevention checklist")}
        intro={t("Most prevention comes down to a few conditions and habits. Work with your healthcare team to know your numbers and your plan:")}
      >
        <div className="checklist">
          <div className="check-item">
            <StepPhoto photo={{ name: "prevention-pressure", alt: t("A clinician checking a seated adult’s blood pressure with an upper-arm cuff") }} />
            <span className="icon-bubble">
              <IconDroplet width={20} height={20} />
            </span>
            <div>
              <h3>{t("Know and control your blood pressure")}</h3>
              <p>
                {t("High blood pressure is the single biggest cause of stroke worldwide — and it is silent. Get it checked regularly, take medication as prescribed, and reduce salt. For many people, keeping blood pressure below 120/80 mmHg (individual targets vary — follow your doctor's advice) is the most powerful stroke-prevention step available.")}
              </p>
            </div>
          </div>

          <div className="check-item">
            <StepPhoto photo={{ name: "prevention-glucose", alt: t("An adult using a glucose meter at home") }} />
            <span className="icon-bubble teal">
              <IconHeart width={20} height={20} />
            </span>
            <div>
              <h3>{t("Manage diabetes carefully")}</h3>
              <p>
                {t("Diabetes damages blood vessels over time and roughly doubles stroke risk. Regular HbA1c checks, medication adherence, and stable glucose control protect the brain's arteries as well as the eyes, kidneys and feet.")}
              </p>
            </div>
          </div>

          <div className="check-item">
            <StepPhoto photo={{ name: "prevention-cholesterol", alt: t("A physician reviewing lab results with a patient") }} />
            <span className="icon-bubble">
              <IconShield width={20} height={20} />
            </span>
            <div>
              <h3>{t("Keep cholesterol in check")}</h3>
              <p>
                {t("Plaque built up in the neck (carotid) arteries can break loose and travel to the brain. A healthy diet, activity, and — when prescribed — statins lower this risk. Do not stop statins without talking to your doctor, even if you feel well.")}
              </p>
            </div>
          </div>

          <div className="check-item">
            <StepPhoto photo={{ name: "prevention-smoking", alt: t("Someone putting a cigarette pack in the bin") }} />
            <span className="icon-bubble red">
              <IconX width={20} height={20} />
            </span>
            <div>
              <h3>{t("Quit smoking — completely")}</h3>
              <p>
                {t("Smoking doubles stroke risk by damaging vessel walls, thickening blood and raising blood pressure. Any amount of quitting helps; risk starts falling within months. Ask about cessation programs, nicotine replacement or medication — they work far better than willpower alone.")}
              </p>
            </div>
          </div>

          <div className="check-item">
            <StepPhoto photo={{ name: "prevention-movement", alt: t("Two adults walking together on a shaded path") }} />
            <span className="icon-bubble teal">
              <IconActivity width={20} height={20} />
            </span>
            <div>
              <h3>{t("Move most days, manage weight, limit alcohol")}</h3>
              <p>
                {t("Aim for around 150 minutes of moderate activity per week (brisk walking, cycling, swimming) plus muscle-strengthening twice weekly — as your health allows. Reach and maintain a healthy weight, and keep alcohol moderate or lower (heavy drinking raises both blood pressure and bleed risk).")}
              </p>
            </div>
          </div>

          <div className="check-item">
            <StepPhoto photo={{ name: "prevention-food", alt: t("A meal of lentils, vegetables, fish and whole grains") }} />
            <span className="icon-bubble">
              <IconLeaf width={20} height={20} />
            </span>
            <div>
              <h3>{t("Eat a brain-friendly diet")}</h3>
              <p>
                {t("Plenty of vegetables, fruit, whole grains, legumes, nuts, fish and healthy fats (think Mediterranean-style eating); less red and processed meat, less sugar, less salt. This pattern lowers blood pressure, cholesterol and diabetes risk at the same time.")}
              </p>
            </div>
          </div>

          <div className="check-item">
            <StepPhoto photo={{ name: "prevention-pulse", alt: t("A clinician checking a patient’s pulse at the wrist") }} />
            <span className="icon-bubble amber">
              <IconAlert width={20} height={20} />
            </span>
            <div>
              <h3>{t("Screen for atrial fibrillation (AF)")}</h3>
              <p>
                {t("An irregular heartbeat lets clots form in the heart, which can travel to the brain — AF multiplies stroke risk about fivefold and is often unnoticed. Check your pulse (or ask a pharmacist / doctor), report palpitations, and if AF is diagnosed, follow the anticoagulation plan exactly. Never stop blood thinners on your own.")}
              </p>
            </div>
          </div>

          <div className="check-item">
            <StepPhoto photo={{ name: "prevention-followup", alt: t("An older adult attending a follow-up consultation") }} />
            <span className="icon-bubble teal">
              <IconCheck width={20} height={20} />
            </span>
            <div>
              <h3>{t("After a TIA or previous stroke: secondary prevention")}</h3>
              <p>
                {t("A past stroke or TIA means the highest-risk category. Attend follow-up appointments, take every prescribed medication, keep all risk factors stricter than before, and act immediately on any new symptoms — a recurrent stroke is often more damaging than the first.")}
              </p>
            </div>
          </div>
        </div>

        <div className="note info" style={{ marginTop: 22 }}>
          <strong>{t("For healthcare professionals:")}</strong>{" "}{t("these align with widely used guidance (WHO, AHA/ASA, ESO) on vascular risk-factor control. Individual targets and regimens must always be tailored to the patient's comorbidities, frailty and preferences.")}
        </div>
      </Section>

      {/* ---------------------------------------------------- recovery */}
      <Section
        id="recovery"
        kicker={t("Recovery")}
        title={t("Rehabilitation: relearning after stroke")}
        intro={t("The brain can form new connections — neuroplasticity. Rehabilitation takes advantage of that, starting as early as it is safe and continuing for months or years.")}
      >
        <div className="grid-3">
          <div className="card">
            <StepPhoto photo={{ name: "therapy-physical", alt: t("A physical therapist supporting a patient as they take a step") }} />
            <h3>
              <span className="icon-bubble">
                <IconActivity width={19} height={19} />
              </span>
              {t("Physical therapy")}
            </h3>
            <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>
              {t("Regains strength, balance, walking and coordination. Repetition and task practice drive the brain to rewire around the damaged area.")}
            </p>
          </div>
          <div className="card">
            <StepPhoto photo={{ name: "therapy-occupational", alt: t("A patient practising fastening a button during occupational therapy") }} />
            <h3>
              <span className="icon-bubble teal">
                <IconHeart width={19} height={19} />
              </span>
              {t("Occupational therapy")}
            </h3>
            <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>
              {t("Rebuilds daily living skills — dressing, bathing, cooking, writing, driving assessment — and suggests aids or home modifications for safety and independence.")}
            </p>
          </div>
          <div className="card">
            <StepPhoto photo={{ name: "therapy-speech", alt: t("A speech therapist listening as a patient practises speaking") }} />
            <h3>
              <span className="icon-bubble amber">
                <IconDroplet width={19} height={19} />
              </span>
              {t("Speech & language therapy")}
            </h3>
            <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>
              {t("Helps with aphasia (understanding or producing speech), dysarthria (slurred speech) and swallowing problems (dysphagia) — which also prevents choking and pneumonia.")}
            </p>
          </div>
        </div>

        <div className="grid-2" style={{ marginTop: 20, alignItems: "start" }}>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>{t("What families and carers can do")}</h3>
            <ul style={{ marginBottom: 0 }}>
              <li>
                <strong>{t("Encourage practice")}</strong>{" "}{t("— short, frequent sessions beat one long exhausting one")}
              </li>
              <li>
                <strong>{t("Support the plan")}</strong>{" "}{t("— medication adherence, appointments, home exercises")}
              </li>
              <li>
                <strong>{t("Watch mood")}</strong>{" "}{t("— depression affects a large share of stroke survivors; it is treatable, not a weakness")}
              </li>
              <li>
                <strong>{t("Make the home safe")}</strong>{" "}{t("— remove trip hazards, improve lighting, install grab rails where needed")}
              </li>
              <li>
                <strong>{t("Keep the person involved")}</strong>{" "}{t("in decisions about their care and goals")}
              </li>
              <li>
                <strong>{t("Look after yourself")}</strong>{" "}{t("— carer burnout is real; ask for help and use respite services")}
              </li>
            </ul>
          </div>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>{t("Recovery milestones — every stroke is different")}</h3>
            <ul className="timeline">
              <li>
                <strong>{t("Days 1–7 · Stabilise")}</strong>
                <StepPhoto photo={{ name: "care-ward", alt: t("A physician speaking with a hospital patient and their family") }} />
                <p>
                  {t("Medical stabilisation in hospital, early assessment, and — as soon as safe — sitting, standing and gentle movement with the therapy team.")}
                </p>
              </li>
              <li>
                <strong>{t("Weeks 1–6 · Intensive practice")}</strong>
                <StepPhoto photo={{ name: "care-therapy", alt: t("A therapist guiding a seated patient during arm practice") }} />
                <p>
                  {t("Daily rehabilitation: walking, arm and hand tasks, speech and swallowing exercises. Many visible gains happen here.")}
                </p>
              </li>
              <li>
                <strong>{t("Months 1–6 · Keep rebuilding")}</strong>
                <StepPhoto photo={{ name: "care-home", alt: t("Two people practising an everyday task together at home") }} />
                <p>
                  {t("Ongoing outpatient or home therapy. Most functional recovery occurs in this window — but progress is not finished after it.")}
                </p>
              </li>
              <li>
                <strong>{t("Beyond 6 months · Long game")}</strong>
                <StepPhoto photo={{ name: "care-long-term", alt: t("An older adult and family member gardening together at a raised planter") }} />
                <p>
                  {t("Continued improvement is possible with persistent practice. Set functional goals and celebrate small gains — they add up.")}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------- warning signs again */}
      <Section id="follow-up" alt kicker={t("Stay vigilant")} title={t("Prevention never fully ends")}>
        <div className="grid-2" style={{ marginTop: 26, alignItems: "start" }}>
          <div>
            <p>
              {t("Even after successful prevention or recovery, risk factors can creep back: blood pressure rises quietly, medications get forgotten, smoking restarts under stress. Make follow-up visits and home monitoring (blood pressure, glucose, pulse) part of ordinary life — like brushing your teeth.")}
            </p>
            <p style={{ marginBottom: 0 }}>
              {t("And remember FAST: if face, arms or speech suddenly look wrong — in anyone, at any time — call emergency services. Fast action is still the most powerful treatment we have.")}
            </p>
          </div>
          <div className="note danger" style={{ marginTop: 0 }}>
            <strong>{t("Emergency reminder:")}</strong>{" "}{t("stroke symptoms require an ambulance now — not a clinic appointment, not an online check, not an AI chat answer. Call")}{" "}
            <strong>{t("999")}</strong>{" "}{t("(199 for ambulance & fire) — Bangladesh’s national emergency numbers.")}
          </div>
        </div>

        <SafetyNote>
          {t("This page provides general educational information, not individual medical advice. Medication choices, targets and exercise plans must be agreed with your healthcare team based on your personal history.")}
        </SafetyNote>
      </Section>
    </>
  );
}
