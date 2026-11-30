import Link from "next/link";
import {
  IconActivity,
  IconAlert,
  IconArrow,
  IconBook,
  IconChat,
  IconCheck,
  IconClock,
  IconHeart,
  IconImage,
  IconShield,
  IconStethoscope,
} from "@/components/Icons";
import { EmergencyBanner, Section } from "@/components/Ui";
import { HeroArt } from "@/components/HeroArt";

export default function HomePage() {
  return (
    <>
      {/* ------------------------------------------------------------ hero */}
      <section className="hero">
        <div className="container inner">
          <div>
            <span className="eyebrow">
              <span className="pulse" aria-hidden />
              Every minute matters
            </span>
            <h1>
              Know the signs of a stroke.{" "}
              <span className="accent">Save a life</span> — including your own.
            </h1>
            <p className="lead">
              A brain stroke happens when blood flow to part of the brain is
              blocked or a blood vessel bursts. It can strike anyone, at any
              age. Learning the warning signs, preventing the risk factors, and
              acting fast in an emergency can make the difference between
              recovery and lasting disability.
            </p>
            <div className="cta-row">
              <Link href="/information" className="btn btn-primary btn-lg">
                Learn the warning signs (FAST)
                <IconArrow width={17} height={17} />
              </Link>
              <Link href="/assistant" className="btn btn-outline btn-lg">
                <IconChat width={17} height={17} />
                Ask the AI assistant
              </Link>
            </div>
            <div className="trust-row">
              <span>
                <IconCheck width={15} height={15} />
                Emergency-first guidance
              </span>
              <span>
                <IconCheck width={15} height={15} />
                Plain language for everyone
              </span>
              <span>
                <IconCheck width={15} height={15} />
                Never a diagnosis — ever
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-glow" aria-hidden />
            <div className="hero-card">
              <HeroArt />
            </div>
            <div className="float-chip chip-a" aria-hidden>
              <span className="mini red">T</span>
              <span>
                Time = brain
                <small>Act within minutes</small>
              </span>
            </div>
            <div className="float-chip chip-b" aria-hidden>
              <span className="mini">F</span>
              <span>
                FAST check
                <small>Face · Arms · Speech · Time</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ emergency */}
      <div className="container" style={{ paddingTop: 32 }}>
        <EmergencyBanner />
      </div>

      {/* --------------------------------------------------- what is it */}
      <Section
        alt
        kicker="Basics"
        title="What is a brain stroke?"
        intro="A stroke is a medical emergency in which the brain is deprived of oxygen, or bleeds into itself. Brain cells begin to die within minutes — but prompt treatment can limit the damage."
      >
        <div className="grid-2" style={{ marginTop: 28, alignItems: "start" }}>
          <div>
            <p>
              Every second, your brain needs a steady supply of blood carrying
              oxygen and nutrients. When that supply is interrupted,{" "}
              <strong>ischaemic stroke</strong> (a blocked vessel, about 8 in 10
              strokes) — or when a weakened vessel bursts,{" "}
              <strong>haemorrhagic stroke</strong> (a bleed, about 2 in 10) —
              the affected brain area stops working.
            </p>
            <p>
              Symptoms appear suddenly: a drooping face, a weak arm, trouble
              speaking, sudden vision loss, or a severe headache. The part of
              the body controlled by the damaged area is affected — which is why
              stroke symptoms vary from person to person.
            </p>
            <p style={{ marginBottom: 0 }}>
              A brief episode with full recovery, called a{" "}
              <strong>transient ischaemic attack (TIA)</strong> or
              &ldquo;mini-stroke&rdquo;, is a serious warning: without
              investigation, the risk of a full stroke in the following days and
              weeks is high. Seek urgent medical evaluation.
            </p>
          </div>
          <div className="grid-2" style={{ gap: 14 }}>
            <div className="stat-card">
              <div className="num">2nd</div>
              <div className="lbl">
                leading cause of death worldwide (WHO)
              </div>
            </div>
            <div className="stat-card">
              <div className="num">1 in 4</div>
              <div className="lbl">
                adults over 25 will have a stroke in their lifetime (WHO)
              </div>
            </div>
            <div className="stat-card">
              <div className="num">15M+</div>
              <div className="lbl">strokes occur worldwide each year</div>
            </div>
            <div className="stat-card">
              <div className="num">80%</div>
              <div className="lbl">
                of premature strokes may be preventable by managing risk factors
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------- FAST */}
      <Section
        kicker="Warning signs"
        title="Remember FAST — the warning signs of a stroke"
        intro="Stroke symptoms start suddenly. Even if they seem mild or they go away, treat it as an emergency. F.A.S.T. is the simplest way to recognise one:"
      >
        <div className="fast-grid" style={{ marginTop: 28 }}>
          <div className="fast-card">
            <div className="letter">F</div>
            <h3>Face</h3>
            <p>
              Has the face drooped on one side? Ask the person to smile — does
              one side sag?
            </p>
          </div>
          <div className="fast-card">
            <div className="letter">A</div>
            <h3>Arms</h3>
            <p>
              Can they raise both arms? Does one arm drift downward or feel
              weak or numb?
            </p>
          </div>
          <div className="fast-card">
            <div className="letter">S</div>
            <h3>Speech</h3>
            <p>
              Is speech slurred, strange, or hard to understand? Can they repeat
              a simple sentence?
            </p>
          </div>
          <div className="fast-card hot">
            <div className="letter">T</div>
            <h3>Time</h3>
            <p>
              Time to call emergency services immediately. Note when symptoms
              were last normal.
            </p>
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: 24 }}>
          <div className="card">
            <h3>
              <span className="icon-bubble amber">
                <IconAlert width={19} height={19} />
              </span>
              Other sudden signs
            </h3>
            <ul style={{ marginBottom: 0 }}>
              <li>Sudden trouble seeing in one or both eyes</li>
              <li>Sudden trouble walking, dizziness, or loss of balance</li>
              <li>Sudden severe headache with no known cause</li>
              <li>Sudden confusion or trouble understanding</li>
            </ul>
          </div>
          <div className="card">
            <h3>
              <span className="icon-bubble red">
                <IconClock width={19} height={19} />
              </span>
              Act within minutes
            </h3>
            <p>
              About 1.9 million brain cells die every minute without blood flow.
              The faster treatment starts, the more brain can be saved — and the
              better the chances of walking, talking, and living independently
              again.
            </p>
          </div>
          <div className="card">
            <h3>
              <span className="icon-bubble teal">
                <IconStethoscope width={19} height={19} />
              </span>
              Even &ldquo;mini-strokes&rdquo; count
            </h3>
            <p>
              Symptoms that fully resolve within minutes (a TIA) are still an
              emergency. Get the same-day medical assessment — it is one of the
              strongest warnings that a full stroke is coming.
            </p>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------- emergency box */}
      <Section alt kicker="Emergency" title="If you suspect a stroke, do this now">
        <div style={{ marginTop: 10 }}>
          <EmergencyBanner compact />
        </div>
        <div className="note danger" style={{ marginTop: 18 }}>
          <strong>Do not wait.</strong> Do not wait for symptoms to pass, do not
          drive the person to hospital yourself, and do not wait for an AI chat
          answer or an image analysis result. Stroke treatments such as
          clot-busting medicine only work within a strict time window that
          starts counting from the moment symptoms began.
        </div>
      </Section>

      {/* ------------------------------------------------------ nav cards */}
      <Section kicker="Explore" title="Where would you like to go?">
        <div className="nav-cards" style={{ marginTop: 24 }}>
          <Link href="/information" className="nav-card">
            <h3>
              Stroke Information
              <IconArrow width={18} height={18} />
            </h3>
            <p>
              Types of stroke, symptoms, risk factors, what happens in the
              brain, what to do — and what not to do — and why emergency care is
              essential.
            </p>
            <span className="card-link">
              <IconBook width={17} height={17} /> Read the guide
            </span>
          </Link>
          <Link href="/prevention" className="nav-card">
            <h3>
              Prevention &amp; Recovery
              <IconArrow width={18} height={18} />
            </h3>
            <p>
              Blood pressure, diabetes and cholesterol control, healthy habits,
              rehabilitation after stroke, and how families can help.
            </p>
            <span className="card-link">
              <IconShield width={17} height={17} /> Stay prevention-minded
            </span>
          </Link>
          <Link href="/assistant" className="nav-card">
            <h3>
              AI Assistant &amp; Image Analysis
              <IconArrow width={18} height={18} />
            </h3>
            <p>
              Ask questions about stroke in plain language, or upload a CT/MRI
              brain image for an experimental AI-assisted analysis (never a
              diagnosis).
            </p>
            <span className="card-link">
              <IconImage width={17} height={17} /> Open the assistant
            </span>
          </Link>
        </div>
      </Section>

      {/* --------------------------------------------------- bottom strip */}
      <Section alt kicker="Why it matters" title="Prevention, recovery, action">
        <div className="grid-3" style={{ marginTop: 24 }}>
          <div className="card" style={{ textAlign: "center" }}>
            <span className="icon-bubble" style={{ margin: "0 auto 12px" }}>
              <IconHeart width={19} height={19} />
            </span>
            <h3 style={{ justifyContent: "center" }}>Prevention works</h3>
            <p style={{ fontSize: "0.93rem", margin: 0 }}>
              Managing blood pressure, quitting smoking, staying active and
              eating well can prevent most strokes.
            </p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <span className="icon-bubble teal" style={{ margin: "0 auto 12px" }}>
              <IconActivity width={19} height={19} />
            </span>
            <h3 style={{ justifyContent: "center" }}>Recovery is possible</h3>
            <p style={{ fontSize: "0.93rem", margin: 0 }}>
              The brain can relearn. Rehabilitation — physical, occupational and
              speech therapy — helps people regain independence.
            </p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <span className="icon-bubble amber" style={{ margin: "0 auto 12px" }}>
              <IconAlert width={19} height={19} />
            </span>
            <h3 style={{ justifyContent: "center" }}>When in doubt, call</h3>
            <p style={{ fontSize: "0.93rem", margin: 0 }}>
              It is always better to call emergency services for a false alarm
              than to delay a real stroke.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
