import { useState } from "react";
import {
  ESSENTIAL_CATEGORIES,
  ESSENTIAL_ITEMS,
  ESSENTIAL_IDS,
} from "../data/essentials";
import type { Status } from "../utils/storage";

export function GuidedInspection({
  statuses,
  notes,
  onAction,
  onNoteChange,
  onExport,
}: {
  statuses: Record<string, Status>;
  notes: Record<string, string>;
  onAction: (id: string, action: Status) => void;
  onNoteChange: (id: string, note: string) => void;
  onExport: () => void;
}) {
  const [step, setStep] = useState(() => {
    const first = ESSENTIAL_CATEGORIES.findIndex((c) =>
      ESSENTIAL_ITEMS[c.id]!.some((i) => !statuses[i.id]),
    );
    return first === -1 ? 4 : first;
  });
  const category = ESSENTIAL_CATEGORIES[step];
  const reviewed = ESSENTIAL_IDS.filter((id) => statuses[id]).length;
  const flagged = ESSENTIAL_IDS.filter((id) => statuses[id] === "flag");
  const skipped = ESSENTIAL_IDS.filter((id) => statuses[id] === "skip").length;
  const actions: { key: Status; label: string }[] = [
    { key: "pass", label: "Looks good" },
    { key: "flag", label: "Flag issue" },
    { key: "skip", label: "Skip" },
  ];
  return (
    <div className="guided-inspection">
      <div className="guided-inner">
        <nav className="guided-steps" aria-label="Inspection stages">
          {ESSENTIAL_CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              aria-current={step === i ? "step" : undefined}
              onClick={() => setStep(i)}
            >
              <span>
                {ESSENTIAL_ITEMS[c.id]!.every((item) => statuses[item.id])
                  ? "✓"
                  : i + 1}
              </span>
              {c.label}
            </button>
          ))}
        </nav>
        {category ? (
          <section key={category.id}>
            <header className="guided-heading">
              <div className="kicker">
                Delivery essentials · Step {step + 1} of 4
              </div>
              <h1>{category.label}.</h1>
              <p>Six things to look at. Flag anything you want to discuss.</p>
            </header>
            <div className="guided-checks">
              {ESSENTIAL_ITEMS[category.id]!.map((item) => (
                <article
                  key={item.id}
                  className={`guided-item ${statuses[item.id] === "flag" ? "guided-flag" : ""}`}
                >
                  <h2>{item.title}</h2>
                  <details>
                    <summary>What to look for</summary>
                    <p>{item.spec}</p>
                  </details>
                  <div
                    className="guided-actions"
                    role="group"
                    aria-label={item.title}
                  >
                    {actions.map((a) => (
                      <button
                        key={a.key}
                        className={`guided-action action-${a.key}`}
                        aria-pressed={statuses[item.id] === a.key}
                        onClick={() => onAction(item.id, a.key)}
                      >
                        {statuses[item.id] === a.key ? "✓ " : ""}
                        {a.label}
                      </button>
                    ))}
                  </div>
                  {statuses[item.id] === "flag" && (
                    <label className="guided-note">
                      Note for your advisor
                      <textarea
                        value={notes[item.id] || ""}
                        onChange={(e) => onNoteChange(item.id, e.target.value)}
                        placeholder="What did you notice?"
                        rows={2}
                      />
                    </label>
                  )}
                </article>
              ))}
            </div>
            <div className="guided-next">
              <p>
                {
                  ESSENTIAL_ITEMS[category.id]!.filter((i) => statuses[i.id])
                    .length
                }{" "}
                of 6 reviewed. You can come back to anything.
              </p>
              <button
                className="btn btn--primary"
                onClick={() => {
                  setStep(step + 1);
                  document
                    .querySelector(".guided-inspection")
                    ?.scrollTo({ top: 0 });
                }}
              >
                {step === 3
                  ? "Review my inspection"
                  : `Next: ${ESSENTIAL_CATEGORIES[step + 1].label}`}{" "}
                →
              </button>
            </div>
          </section>
        ) : (
          <section className="guided-review">
            <div className="kicker">Your delivery notes</div>
            <h1>
              {reviewed === 24
                ? "Walkthrough reviewed."
                : "Here’s where you are."}
            </h1>
            <p>
              {reviewed} of 24 reviewed · {flagged.length} flagged · {skipped}{" "}
              skipped · {24 - reviewed} still unchecked
            </p>
            <p>
              This is a short delivery walkthrough. It does not cover every item
              in the full inspection.
            </p>
            {flagged.map((id) => {
              const item = ESSENTIAL_CATEGORIES.flatMap(
                (c) => ESSENTIAL_ITEMS[c.id]!,
              ).find((i) => i.id === id)!;
              return (
                <article key={id}>
                  <h2>{item.title}</h2>
                  <p>{notes[id] || "No note added."}</p>
                </article>
              );
            })}
            <div className="hero-actions">
              <button className="btn btn--primary" onClick={onExport}>
                Download essentials report
              </button>
              <button className="btn" onClick={() => setStep(0)}>
                Review checks
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
