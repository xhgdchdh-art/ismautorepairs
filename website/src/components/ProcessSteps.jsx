import Reveal from "./Reveal";
import { Container, GlassCard, Section } from "./Section";

const steps = [
  {
    number: "01",
    title: "Booking & Fault Description",
    description:
      "Customer explains the symptoms, warning lights, noises, drivability issues, or previous repair history before the vehicle is booked in.",
    icon: "booking",
  },
  {
    number: "02",
    title: "Vehicle Inspection & Diagnostic Testing",
    description:
      "We carry out checks using diagnostic equipment, visual inspection, live data, road testing where needed, and VHC reporting with photos or videos.",
    icon: "diagnostics",
  },
  {
    number: "03",
    title: "Clear Findings & Repair Plan",
    description:
      "The fault path is explained clearly before work starts, with repair options, parts requirements, estimated cost, and expected outcome.",
    icon: "report",
  },
  {
    number: "04",
    title: "Repair, Replacement or Corrective Work",
    description:
      "Work is carried out properly using suitable parts, correct procedures, and checks to confirm the original issue is being resolved.",
    icon: "repair",
  },
  {
    number: "05",
    title: "Final Testing & Handover",
    description:
      "The vehicle is rechecked, tested, and handed back with a clear explanation of what was done and any further advice if needed.",
    icon: "handover",
  },
];

function StepIcon({ name }) {
  const common = {
    className: "process-icon",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  if (name === "booking") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M7 3v3M17 3v3M4.5 8.5h15M6.5 6h11c1.1 0 2 .9 2 2v11c0 1.1-.9 2-2 2h-11c-1.1 0-2-.9-2-2V8c0-1.1.9-2 2-2Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 13.2l1.6 1.6L15.6 10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "diagnostics") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M4.5 6.5h15v11h-15v-11Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M7 15.5l3-3 2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 20h8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "report") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M7 4.5h7l3 3V19c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V6.5c0-1.1.9-2 2-2Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M14 4.5v3c0 1.1.9 2 2 2h3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M8 13h8M8 16.5h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "repair") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M21 7.5a5 5 0 0 1-6.7 4.7L8.2 18.3a2.2 2.2 0 0 1-3.1 0l-.4-.4a2.2 2.2 0 0 1 0-3.1l6.1-6.1A5 5 0 0 1 16.5 3l-2.1 2.1 2.5 2.5L19 5.5A5 5 0 0 1 21 7.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg {...common} aria-hidden="true">
      <path
        d="M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8.8 12.2l2.1 2.1 4.7-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProcessSteps() {
  return (
    <Section id="process">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="text-[11px] font-semibold tracking-[0.26em] text-white/50">
            PROCESS
          </div>
          <h2 className="font-display mt-5 text-balance text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-4xl">
            How we diagnose, repair, and hand back your vehicle properly.
          </h2>
        </div>

        <div className="mt-10">
          <GlassCard className="process-panel overflow-hidden p-0">
            {steps.map((s, i) => (
              <Reveal key={s.number} delayMs={i * 60}>
                <div className="process-row">
                  <div className="process-number">{s.number}</div>
                  <div className="process-title">
                    <span className="process-title-text">{s.title}</span>
                    <span className="process-icon-wrap" aria-hidden="true">
                      <StepIcon name={s.icon} />
                    </span>
                  </div>
                  <p className="process-description">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </GlassCard>
        </div>
      </Container>
    </Section>
  );
}
