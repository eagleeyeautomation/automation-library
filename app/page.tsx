import {
  Archive,
  BadgeCheck,
  Boxes,
  ClipboardList,
  DatabaseZap,
  FileCheck2,
  MailCheck,
  Repeat2,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";

const patterns = [
  {
    name: "Lead routing",
    icon: MailCheck,
    description:
      "Capture, enrich, score, assign, and follow up with inbound leads before they go cold."
  },
  {
    name: "Client onboarding",
    icon: ClipboardList,
    description:
      "Turn signed work into intake tasks, document collection, kickoff reminders, and handoff notes."
  },
  {
    name: "Reporting sync",
    icon: DatabaseZap,
    description:
      "Move source data into clean operational views for pipeline, delivery, and leadership reporting."
  },
  {
    name: "Renewal reminders",
    icon: Repeat2,
    description:
      "Create timed renewal, compliance, and follow-up sequences with owner visibility."
  }
];

const readiness = [
  "Inputs and outputs are documented",
  "Environment variables are named",
  "Rollback steps are available",
  "Owner and maintenance cadence are assigned"
];

export default function Home() {
  const owner =
    process.env.NEXT_PUBLIC_LIBRARY_OWNER ?? "delivery@eagleeyeautomation.com";

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top">
          <span>
            <Boxes size={22} aria-hidden="true" />
          </span>
          Automation Library
        </a>
        <nav>
          <a href="#patterns">Patterns</a>
          <a href="#readiness">Readiness</a>
          <a href={`mailto:${owner}`}>Owner</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div>
          <p className="eyebrow">
            <Sparkles size={15} aria-hidden="true" />
            Reusable delivery assets
          </p>
          <h1>Automation patterns that make client delivery repeatable.</h1>
          <p>
            A central library for reusable workflows, templates, integration
            notes, and quality standards used across Eagle Eye Automation builds.
          </p>
        </div>
        <div className="hero-panel">
          <Archive size={26} aria-hidden="true" />
          <strong>Delivery-ready assets</strong>
          <span>Patterns are documented with ownership, required data, testing notes, and deployment expectations.</span>
        </div>
      </section>

      <section className="section" id="patterns">
        <div className="section-heading">
          <p className="eyebrow">Catalog</p>
          <h2>Core automation patterns</h2>
        </div>
        <div className="pattern-grid">
          {patterns.map(({ name, icon: Icon, description }) => (
            <article className="card" key={name}>
              <div className="icon-box">
                <Icon size={23} aria-hidden="true" />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section readiness" id="readiness">
        <div>
          <p className="eyebrow">Release quality</p>
          <h2>Every reusable automation needs a clear operating contract.</h2>
        </div>
        <div className="check-panel">
          {readiness.map((item) => (
            <span key={item}>
              <BadgeCheck size={18} aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="footer-band">
        <span><Workflow size={18} aria-hidden="true" />Composable patterns</span>
        <span><FileCheck2 size={18} aria-hidden="true" />Documented checks</span>
        <span><ShieldCheck size={18} aria-hidden="true" />Maintainable delivery</span>
      </section>
    </main>
  );
}
