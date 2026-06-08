import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  DatabaseZap,
  GitBranch,
  Mail,
  MessageSquareText,
  PhoneCall,
  RadioTower,
  Route,
  ShieldCheck,
  Zap
} from "lucide-react";

const pillars = [
  {
    icon: BrainCircuit,
    title: "AI Call Routing",
    copy: "Score intent, match demand, and send every caller to the best buyer, team, or campaign path."
  },
  {
    icon: MessageSquareText,
    title: "Lead-to-Call Automation",
    copy: "Trigger SMS, email, and voice workflows that move high-intent leads into live conversations."
  },
  {
    icon: RadioTower,
    title: "Voice Infrastructure",
    copy: "Operate call flows, tracking numbers, routing logic, and real-time events from one revenue layer."
  },
  {
    icon: DatabaseZap,
    title: "Consumer Data Insights",
    copy: "Enrich leads before the call connects so routing decisions are based on quality, fit, and value."
  },
  {
    icon: BarChart3,
    title: "Attribution and ROI",
    copy: "Connect campaigns, calls, buyers, outcomes, and revenue into clear optimization signals."
  },
  {
    icon: ShieldCheck,
    title: "Compliance-Aware Logic",
    copy: "Build workflows with the controls serious performance teams need around consent and quality."
  }
];

const workflow = [
  "Capture lead",
  "Enrich profile",
  "Score intent",
  "Route live call",
  "Automate follow-up",
  "Attribute revenue"
];

const audiences = ["Agencies", "Brands", "Networks", "Call buyers", "Lead sellers"];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="RingFuel home">
          <Image
            src="/images/rf1.png"
            width={488}
            height={310}
            alt="RingFuel"
            priority
          />
        </a>
        <nav aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#workflow">Workflow</a>
          <a href="#use-cases">Use cases</a>
        </nav>
        <a className="header-cta" href="mailto:sales@ringfuel.io">
          <Mail size={16} />
          Contact
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Voice revenue operating system</p>
          <h1>Voice Infrastructure Built for Revenue Teams</h1>
          <p className="hero-text">
            RingFuel combines AI-driven call routing, real-time lead-to-call
            automation, multi-channel follow-up, and consumer data insights in
            one operating layer for performance agencies, brands, and networks.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="mailto:sales@ringfuel.io">
              Contact for more info
              <ArrowRight size={18} />
            </a>
            <a className="secondary-button" href="mailto:sales@ringfuel.io">
              sales@ringfuel.io
            </a>
          </div>
          <div className="audience-strip" aria-label="Built for">
            {audiences.map((audience) => (
              <span key={audience}>{audience}</span>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-label="RingFuel call routing interface">
          <div className="route-card route-card-one">
            <span>AI score</span>
            <strong>94%</strong>
          </div>
          <div className="route-card route-card-two">
            <span>Best buyer</span>
            <strong>$84.20</strong>
          </div>
          <Image
            className="hero-mark"
            src="/images/rf5.png"
            width={1536}
            height={1024}
            alt="RingFuel icon with phone, flame, and fuel line"
            priority
          />
          <div className="signal-board">
            <div>
              <PhoneCall size={18} />
              <span>Live call routed</span>
            </div>
            <div className="signal-wave" />
          </div>
        </div>
      </section>

      <section className="metrics-band" aria-label="Platform highlights">
        <div>
          <strong>1 layer</strong>
          <span>routing, automation, attribution</span>
        </div>
        <div>
          <strong>3 channels</strong>
          <span>SMS, email, and voice orchestration</span>
        </div>
        <div>
          <strong>Real time</strong>
          <span>buyer logic and lead decisions</span>
        </div>
      </section>

      <section className="section" id="platform">
        <div className="section-heading">
          <p className="eyebrow">Platform pillars</p>
          <h2>More than call tracking. More than bidding.</h2>
          <p>
            RingFuel is designed as the operating layer between marketing
            demand, lead data, buyer logic, and live conversations.
          </p>
        </div>
        <div className="pillar-grid">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article className="pillar" key={pillar.title}>
                <Icon size={24} />
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="workflow-section" id="workflow">
        <div className="workflow-copy">
          <p className="eyebrow">Operating workflow</p>
          <h2>Turn lead signals into live revenue decisions.</h2>
          <p>
            Every lead can be enriched, scored, routed, followed up with, and
            attributed without stitching together a brittle stack of point tools.
          </p>
        </div>
        <div className="workflow-rail">
          {workflow.map((step, index) => (
            <div className="workflow-step" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
              {index < workflow.length - 1 ? <ArrowRight size={18} /> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="section split" id="use-cases">
        <div>
          <p className="eyebrow">Who it is for</p>
          <h2>Built for teams that monetize conversations.</h2>
        </div>
        <div className="use-case-list">
          {[
            "Performance agencies optimizing spend across call-heavy campaigns",
            "Lead networks routing demand to the highest-value buyer path",
            "Brands improving speed-to-lead and contact rates",
            "Call buyers filtering for quality, intent, geography, and fit"
          ].map((item) => (
            <div className="use-case" key={item}>
              <CheckCircle2 size={20} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="architecture-section">
        <div className="section-heading">
          <p className="eyebrow">Launch architecture</p>
          <h2>Fast marketing site now. SaaS-ready foundation later.</h2>
        </div>
        <div className="architecture-grid">
          <div>
            <Route size={24} />
            <strong>Frontend</strong>
            <span>Next.js + TypeScript, deployed on Vercel</span>
          </div>
          <div>
            <GitBranch size={24} />
            <strong>Launch data</strong>
            <span>No database needed for the first landing page</span>
          </div>
          <div>
            <Zap size={24} />
            <strong>Growth stack</strong>
            <span>HubSpot or Pipedrive for qualified sales conversations</span>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <Image
          src="/images/rf4.png"
          width={1536}
          height={1024}
          alt=""
          aria-hidden="true"
        />
        <div>
          <p className="eyebrow">Ready to fuel your call revenue engine?</p>
          <h2>Bring routing, automation, and consumer intelligence into one voice layer.</h2>
          <a className="primary-button" href="mailto:sales@ringfuel.io">
            Contact sales@ringfuel.io
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <footer>
        <Image src="/images/rf1.png" width={244} height={155} alt="RingFuel" />
        <span>Voice infrastructure and lead-to-call automation.</span>
        <a href="mailto:sales@ringfuel.io">sales@ringfuel.io</a>
      </footer>
    </main>
  );
}
