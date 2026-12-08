import { Link } from "react-router-dom";
import { InfoPage, Section } from "../components/InfoPage";
import { useSeo } from "../hooks/useSeo";
export default function HowItWorks() {
  useSeo({
    title: "How it works — a simple Tesla delivery checklist",
    description:
      "Open the free checklist in your browser or download a printable PDF. No model selection, account, or app setup needed.",
    canonical: "https://teslachecklistpro.com/how-it-works",
  });
  return (
    <InfoPage
      eyebrow="HOW IT WORKS"
      title="A checklist. Your way."
      lede="Read it on your phone or take a printed copy. No account, model selection, or setup needed."
    >
      <Section title="Open it or download it.">
        <p>
          The browser checklist has 24 essentials in four sections. Tick the
          boxes if helpful, or simply read along. Turn on checking tips for more
          detail.
        </p>
        <p style={{ marginTop: 16 }}>
          The free two-page PDF includes the same checks, guidance, and room for
          handwritten notes. Download it before your appointment to have it
          available without a connection.
        </p>
        <div className="hero-actions">
          <Link className="btn btn--primary" to="/app">
            View checklist →
          </Link>
          <a className="btn" href="/tesla-delivery-checklist.pdf" download>
            Download PDF ↓
          </a>
        </div>
      </Section>
      <Section title="Talk through anything you find.">
        <p>
          Take photos with your phone and discuss your concerns with the
          delivery advisor. Ask for written confirmation of agreed follow-up.
          This checklist is a practical reference, not a guarantee that every
          issue will be found.
        </p>
      </Section>
      <Section title="Keep it simple.">
        <p>
          Browser checkboxes are temporary and clear when you leave or reload
          the checklist. The download is a blank checklist for use on paper; it
          does not include your browser ticks. For saved notes and a longer
          inspection, the detailed tool is available at the bottom of the
          checklist page.
        </p>
      </Section>
    </InfoPage>
  );
}
