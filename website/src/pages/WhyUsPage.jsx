import Reveal from "../components/Reveal";
import { Container, GlassCard, Section } from "../components/Section";

const rows = [
  {
    title: "Straight Diagnostics",
    icon: "diagnostics",
    body:
      "We believe repairs should begin with proper testing and inspection—not guesswork. Diagnostic work is explained clearly, supported with visual evidence where possible, and focused on identifying the actual cause of the fault before repairs begin.",
  },
  {
    title: "Built Around Fault Finding",
    icon: "method",
    body:
      "Many vehicles arrive with ongoing faults, repeat issues, or unsuccessful previous repairs. Our approach focuses on structured diagnosis, drivability assessment, and methodical testing to understand the condition of the vehicle properly.",
  },
  {
    title: "Repairs That Make Sense",
    icon: "repair",
    body:
      "Work is carried out with long-term reliability and real-world use in mind. We focus on practical, transparent repairs that solve the issue correctly and are explained clearly before work is authorised.",
  },
];

function WhyIcon({ name }) {
  const common = {
    className: "why-row-icon",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  if (name === "diagnostics") {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M7 3H5a2 2 0 0 0-2 2v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M17 21h2a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7.5 12h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9.5 9.5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9.5 14.5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "method") {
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
        <path d="M8 13h8M8 16.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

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

export default function WhyUsPage() {
  return (
    <Section id="why-us">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="text-[11px] font-semibold tracking-[0.26em] text-white/50">
            WHY ISM AUTO REPAIRS
          </div>
          <h1 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl">
            Diagnostics-led repairs with clear communication and proper process.
          </h1>
          <p className="mt-5 max-w-3xl text-pretty text-base leading-relaxed text-white/75 sm:text-lg">
            We focus on identifying the actual fault before recommending repairs. Every vehicle is assessed based on symptoms, testing, inspection results, and real-world
            drivability—not assumptions or unnecessary parts replacement.
          </p>
        </div>

        <div className="mt-12">
          <div className="why-rows">
            {rows.map((r, i) => (
              <Reveal key={r.title} delayMs={i * 60}>
                <GlassCard className="why-row group">
                  <div className="why-row-inner">
                    <div className="why-row-left">
                      <span className="why-row-icon-wrap" aria-hidden="true">
                        <WhyIcon name={r.icon} />
                      </span>
                      <div className="why-row-title font-display">{r.title}</div>
                    </div>
                    <div className="why-row-right">
                      <p className="why-row-body">{r.body}</p>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

