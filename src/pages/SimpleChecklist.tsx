import { useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { track } from "@vercel/analytics";
import { Nav, Footer } from "./Marketing";
import { ESSENTIAL_CATEGORIES, ESSENTIAL_ITEMS } from "../data/essentials";
import { useSeo } from "../hooks/useSeo";
import { ChecklistAccessories } from "../components/ChecklistAccessories";
import { MODELS } from "./Marketing";
import type { ModelId } from "../data/accessories";

export default function SimpleChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [tips, setTips] = useState(false);
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const model = MODELS.find(m => m.id === params.get('model'))?.id as ModelId | undefined;
  const started = useRef(false);
  const completed = useRef(false);
  const totalItems = Object.values(ESSENTIAL_ITEMS).flat().length;
  const toggleItem = (id: string, value: boolean) => {
    const next = { ...checked, [id]: value };
    setChecked(next);
    if (!started.current) {
      started.current = true;
      track('checklist_started', { model: model ?? 'unspecified', placement: pathname });
    }
    if (!completed.current && Object.values(next).filter(Boolean).length === totalItems) {
      completed.current = true;
      track('checklist_completed', { model: model ?? 'unspecified', placement: pathname });
    }
  };
  useSeo({
    title: "Free Tesla delivery checklist — view or download PDF",
    description:
      "A simple 24-item Tesla delivery checklist. Read it in your browser or download the free printable PDF with space for notes. No signup or setup.",
    canonical: `https://teslachecklistpro.com${pathname === "/print" ? "/print" : "/app"}`,
  });
  return (
    <>
      <div className="no-print">
        <Nav />
      </div>
      <main className="simple-checklist shell">
        <header className="simple-heading">
          <div className="kicker">Keep delivery day simple</div>
          <h1>Your Tesla delivery checklist.</h1>
          <p>
            24 things to look over before you leave. Read along on your phone,
            or take a printed copy.
          </p>
          <div className="hero-actions no-print">
            <a
              className="btn btn--primary"
              href="/tesla-delivery-checklist.pdf"
              download
              onClick={() =>
                track("checklist_pdf_download", { placement: pathname, model: model ?? 'unspecified' })
              }
            >
              Download PDF ↓
            </a>
            <button className="btn btn--ghost" onClick={() => {
              track('checklist_print', { placement: pathname, model: model ?? 'unspecified' });
              window.print();
            }}>
              Print this page
            </button>
          </div>
          <p className="simple-caption no-print">
            Free · 2-page PDF · Space for handwritten notes
          </p>
        </header>
        <div className="simple-toolbar no-print">
          <label>
            <input
              type="checkbox"
              checked={tips}
              onChange={(e) => setTips(e.target.checked)}
            />{" "}
            Show checking tips
          </label>
          <span>Tick boxes if you like. Nothing to submit.</span>
        </div>
        <div className="simple-sections">
          {ESSENTIAL_CATEGORIES.map((cat, index) => (
            <section className="simple-section" key={cat.id}>
              <h2>
                <span>0{index + 1}</span>
                {cat.label}
              </h2>
              <div>
                {ESSENTIAL_ITEMS[cat.id]!.map((item) => (
                  <div className="simple-item" key={item.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={!!checked[item.id]}
                        onChange={(e) =>
                          toggleItem(item.id, e.target.checked)
                        }
                      />
                      <span>{item.title}</span>
                    </label>
                    {tips && <p>{item.spec}</p>}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className="simple-after">
          <h2>Something doesn’t look right?</h2>
          <p>
            Take a photo with your phone, note where the issue is, and discuss
            it with your advisor. Ask for written confirmation of any agreed
            follow-up.
          </p>
          <p className="simple-caption">
            This is a short delivery reference, not a full inspection.
            Checkboxes last until you leave or reload this page. The PDF is a
            blank copy to use on paper.
          </p>
          <details className="no-print">
            <summary>Want a more thorough check?</summary>
            <p>
              The detailed 147-point tool is still available, including saved
              notes and inspection reports.
            </p>
            <Link className="text-link" to="/app/detailed">
              Open the detailed inspection →
            </Link>
          </details>
        </section>
        <ChecklistAccessories model={model} placement="checklist_end" />
        <aside className="simple-related no-print">
          <div>
            <h2>Before delivery day</h2>
            <p>Know what to bring and what to expect.</p>
          </div>
          <div>
            <Link to="/tesla-delivery-day-timeline">
              Read the delivery guide ↗
            </Link>
          </div>
        </aside>
      </main>
      <div className="no-print">
        <Footer />
      </div>
    </>
  );
}
