import { useState } from "react";
import { InfoPage } from "../components/InfoPage";
import { useSeo } from "../hooks/useSeo";

interface QA {
  q: string;
  a: string;
}

const FAQS: QA[] = [
  {
    q: "Is it free?",
    a: "Yes. Open the browser checklist or download the free two-page PDF. No account is required.",
  },
  {
    q: "Do I need to select a model?",
    a: "No. The 24 essentials are available immediately. Skip anything that does not apply to your vehicle.",
  },
  {
    q: "Are checkboxes saved?",
    a: "Checkboxes last only while this page stays open. Leaving or reloading clears them. The PDF is a blank checklist for use on paper.",
  },
  {
    q: "Can I use it offline?",
    a: "Download the PDF before your appointment and open the saved file without a connection.",
  },
  {
    q: "What if I find an issue?",
    a: "Take a photo with your phone, discuss the issue with your advisor, and ask for written confirmation of agreed follow-up.",
  },
  {
    q: "Is there a longer checklist?",
    a: "Yes. Open the detailed inspection from the link at the bottom of the browser checklist for saved notes and reports.",
  },
  {
    q: "Is this an official Tesla checklist?",
    a: "No. TeslaChecklistPro is independent and is not affiliated with Tesla, Inc.",
  },
];

function FaqItem({
  q,
  a,
  open,
  onToggle,
}: QA & { open: boolean; onToggle: () => void }) {
  return (
    <div style={{ borderBottom: "1px solid var(--line)" }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          padding: "20px 0",
          background: "transparent",
          border: "none",
          textAlign: "left",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          color: "var(--fg-0)",
          fontFamily: "inherit",
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 500 }}>{q}</span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 14,
            color: "var(--accent)",
            flexShrink: 0,
            transform: open ? "rotate(45deg)" : "none",
            transition: "transform 180ms cubic-bezier(0.2,0,0,1)",
          }}
        >
          +
        </span>
      </button>
      {open && (
        <p
          style={{
            padding: "0 0 20px",
            fontSize: 14,
            color: "var(--fg-1)",
            lineHeight: 1.65,
          }}
        >
          {a}
        </p>
      )}
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  useSeo({
    title: "FAQ — Tesla delivery inspection checklist questions",
    description:
      "Common questions about the TeslaChecklistPro delivery inspection: what it costs, what it covers, offline use, PDF export, and how advisors handle flagged items.",
    canonical: "https://teslachecklistpro.com/faq",
    jsonLd,
  });

  return (
    <InfoPage
      eyebrow="FAQ"
      title={
        <>
          Questions we get{" "}
          <span style={{ color: "var(--accent)" }}>before delivery day.</span>
        </>
      }
      lede="Simple tools, without the setup."
    >
      <div style={{ borderTop: "1px solid var(--line)" }}>
        {FAQS.map((f, i) => (
          <FaqItem
            key={f.q}
            q={f.q}
            a={f.a}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </InfoPage>
  );
}
