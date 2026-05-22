import Reveal from "./Reveal";
import { Container, GlassCard, Section } from "./Section";
import { useId, useState } from "react";

const rows = [
  {
    year: "01",
    label: "Diagnosis before parts replacement",
    body:
      "We start by checking the actual fault before ordering or fitting parts. That helps avoid unnecessary replacement costs and reduces wasted time on guesswork.",
  },
  {
    year: "02",
    label: "Clear communication on faults and next steps",
    body:
      "You are told what has been found, what needs attention now, and what can be monitored. We explain the likely cause, the repair route, and any parts or labour involved before work moves ahead.",
  },
  {
    year: "03",
    label: "Repair-first mindset, not sales-first",
    body:
      "Our approach is to solve the problem properly, not upsell work that is not needed. Where repair is sensible, we focus on that first instead of pushing unnecessary replacements.",
  },
  {
    year: "04",
    label: "Road-useable results with practical workshop support",
    body:
      "The goal is a vehicle that drives properly and can be relied on day to day. After repairs, we check operation, drivability, and overall usability so the result works in real conditions, not just on paper.",
  },
];

export default function Credentials() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="credentials" className="border-y border-white/[0.05]">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="text-[11px] font-semibold tracking-[0.26em] text-white/50">
            HOW WE OPERATE
          </div>
          <h2 className="font-display mt-5 text-balance text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-4xl">
            A workshop process designed to reduce wasted time, wasted money, and repeat visits.
          </h2>
        </div>

        <div className="mt-10">
          <div className="accordion-container px-6 sm:px-0">
            <GlassCard className="accordion divide-y divide-white/[0.08] overflow-hidden p-0">
              {rows.map((r, i) => {
                const isOpen = openIndex === i;
                const contentId = `${baseId}-accordion-content-${i}`;
                const triggerId = `${baseId}-accordion-trigger-${i}`;

                return (
                  <Reveal key={r.label} delayMs={i * 70}>
                    <div className="accordion-item">
                      <button
                        id={triggerId}
                        className="accordion-trigger"
                        type="button"
                        aria-controls={contentId}
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex((current) => (current === i ? -1 : i))}
                      >
                        <span className="accordion-number">{r.year}</span>
                        <span className="accordion-title">{r.label}</span>
                        <span className={["accordion-icon", isOpen ? "is-open" : ""].join(" ")}>
                          <span className="accordion-icon-line" />
                          <span className="accordion-icon-line accordion-icon-line--vertical" />
                        </span>
                      </button>

                      <div
                        id={contentId}
                        role="region"
                        aria-labelledby={triggerId}
                        className={["accordion-content", isOpen ? "is-open" : ""].join(" ")}
                        style={{ ["--accordion-max-h"]: isOpen ? "220px" : "0px" }}
                      >
                        <div className="accordion-content-inner">
                          <p>{r.body}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </GlassCard>
          </div>
        </div>
      </Container>
    </Section>
  );
}
