import { track } from "@vercel/analytics";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logoMark from "../assets/logo-mark.svg";
import { ModelSilhouette } from "../components/ModelSilhouette";
import { ThemeToggle } from "../components/ThemeToggle";
import { useSeo } from "../hooks/useSeo";

export const MODELS = [
  { id: "model-3", name: "Model 3" },
  { id: "model-y", name: "Model Y" },
  { id: "model-s", name: "Model S" },
  { id: "model-x", name: "Model X" },
  { id: "cybertruck", name: "Cybertruck" },
];
const links = [
  { to: "/inspection", label: "Checklists" },
  { to: "/tesla-delivery-day-timeline", label: "Delivery guides" },
  { to: "/tesla-delivery-day-accessories", label: "Accessories" },
];
export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <div className="shell nav-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img src={logoMark} width="23" height="23" alt="" />
          TeslaChecklist<span>Pro</span>
        </Link>
        <nav className="desktop-links" aria-label="Main navigation">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link className="btn btn--primary nav-start" to="/app">
          View checklist <span aria-hidden="true">↗</span>
        </Link>
        <button
          className="btn menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-links"
          aria-label="Mobile navigation"
        >
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/app" onClick={() => setOpen(false)}>
            View checklist →
          </Link>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer shell">
      <div className="footer-top">
        <div>
          <Link className="brand" to="/">
            TeslaChecklist<span>Pro</span>
          </Link>
          <p>A little preparation. A better delivery day.</p>
        </div>
        <div className="footer-links">
          <Link to="/how-it-works">How it works</Link>
          <Link to="/owners">Our sources</Link>
          <Link to="/faq">FAQ</Link>
          <ThemeToggle compact />
        </div>
      </div>
      <div className="footer-models">
        {MODELS.map((m) => (
          <Link key={m.id} to={`/${m.id}-delivery-checklist`}>
            {m.name} checklist
          </Link>
        ))}
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} TeslaChecklistPro{" "}
        <span>Independent. Not affiliated with Tesla, Inc.</span>
      </div>
    </footer>
  );
}
export default function Marketing() {
  useSeo({
    title: "TeslaChecklistPro — Free Tesla delivery inspection checklist",
    description:
      "Get ready for your Tesla delivery. Free inspection checklist, practical delivery guides, and a considered accessories shortlist. No signup required.",
    canonical: "https://teslachecklistpro.com/",
  });
  return (
    <>
      <Nav />
      <main>
        <section className="shell home-hero">
          <div className="hero-copy">
            <div className="kicker">Your Tesla. Your delivery day.</div>
            <h1>
              Enjoy the moment.
              <br />
              <span>Check the details.</span>
            </h1>
            <p>
              A clearer path from delivery day to your first drive. Know what to
              check, what to bring, and which extras are worth a look.
            </p>
            <div className="hero-actions">
              <Link className="btn btn--primary" to="/app">
                View checklist <span aria-hidden="true">↗</span>
              </Link>
              <a
                className="btn btn--primary"
                href="/tesla-delivery-checklist.pdf"
                download
                onClick={() =>
                  track("checklist_pdf_download", { placement: "homepage" })
                }
              >
                Download PDF ↓
              </a>
            </div>
            <div className="hero-assurance">
              <span>Free to use</span>
              <span>No account needed</span>
              <span>Print or use your phone</span>
            </div>
          </div>
          <div
            className="delivery-preview"
            aria-label="Example delivery checklist"
          >
            <div className="preview-top">
              <span className="kicker">Delivery companion</span>
              <span className="preview-tag">Preview</span>
            </div>
            <div className="car-stage">
              <ModelSilhouette id="model-y" />
            </div>
            <div className="preview-heading">
              <h2>Ready for a closer look?</h2>
              <p>One check at a time.</p>
            </div>
            <div className="sample-check">
              <span className="sample-tick">✓</span>
              <span>Walk around the exterior</span>
              <span className="sample-done">Checked</span>
            </div>
            <div className="sample-check">
              <span className="sample-circle" />
              <span>Check the interior</span>
              <span className="sample-arrow">↗</span>
            </div>
            <div className="sample-check">
              <span className="sample-circle" />
              <span>Review your documents</span>
            </div>
            <div className="preview-bottom">
              <span>24 essentials. On your phone or on paper.</span>
              <Link to="/app">View checklist →</Link>
            </div>
          </div>
        </section>
        <section id="choose-model" className="model-section">
          <div className="shell">
            <div className="section-heading">
              <div>
                <div className="kicker">Start with your Tesla</div>
                <h2>Which one is yours?</h2>
              </div>
              <p>Delivery advice for your model.</p>
            </div>
            <div className="model-grid">
              {MODELS.map((m) => (
                <Link
                  className="model-tile"
                  key={m.id}
                  to={`/${m.id}-delivery-checklist`}
                >
                  <div className="model-art">
                    <ModelSilhouette id={m.id} />
                  </div>
                  <div>
                    <h3>{m.name}</h3>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <p>Explore the checklist</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="shell journey-section">
          <div className="section-heading">
            <div>
              <div className="kicker">Less guesswork</div>
              <h2>A good start to ownership.</h2>
            </div>
          </div>
          <div className="journey-grid">
            {[
              {
                n: "01",
                title: "Before you go",
                text: "Get your documents together and know what to expect at pickup.",
                link: "/tesla-delivery-day-timeline",
                cta: "Plan your delivery",
              },
              {
                n: "02",
                title: "At the car",
                text: "Keep the checklist open on your phone or bring a printed copy. Discuss any concerns with your advisor.",
                link: "/app",
                cta: "View the checklist",
              },
              {
                n: "03",
                title: "Make it yours",
                text: "Explore useful accessories, with reasons to buy and reasons to skip.",
                link: "/tesla-delivery-day-accessories",
                cta: "Browse the shortlist",
              },
            ].map((s) => (
              <article key={s.n}>
                <span className="step-number">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <Link className="text-link" to={s.link}>
                  {s.cta} ↗
                </Link>
              </article>
            ))}
          </div>
        </section>
        <section className="essentials-section">
          <div className="shell essentials-layout">
            <div>
              <div className="kicker">Useful extras, thoughtfully chosen</div>
              <h2>
                Make room for
                <br />
                what you’ll actually use.
              </h2>
              <p>
                Start with your needs, not a shopping cart. Explore the
                shortlist and check fitment before you buy.
              </p>
              <Link className="btn" to="/tesla-delivery-day-accessories">
                Explore accessories ↗
              </Link>
            </div>
            <div className="essentials-list">
              {[
                {
                  n: "01",
                  title: "Protect the everyday",
                  text: "Floor mats & interior accessories",
                  category: "interior",
                },
                {
                  n: "02",
                  title: "A place for the little things",
                  text: "Console organization",
                  category: "organization",
                },
                {
                  n: "03",
                  title: "Think ahead to charging",
                  text: "Mobile charging options",
                  category: "charging",
                },
              ].map((a) => (
                <Link
                  key={a.n}
                  to={`/tesla-delivery-day-accessories?category=${a.category}`}
                >
                  <span>{a.n}</span>
                  <div>
                    <h3>{a.title}</h3>
                    <p>{a.text}</p>
                  </div>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="shell trust-section">
          <div className="kicker">Built around owner experience</div>
          <h2>Practical advice. Sources you can follow.</h2>
          <p>
            Our checklist draws on owner discussions and delivery reports. Use
            it to record what you find and ask informed questions at pickup.
          </p>
          <div className="source-names">
            <span>TeslaMotorsClub</span>
            <span>r/TeslaLounge</span>
            <span>Cybertruck Owners Club</span>
          </div>
          <Link className="text-link" to="/owners">
            Read about our sources →
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
