import Reveal from "../components/Reveal";
import { Container, GlassCard, Section } from "../components/Section";

const categories = [
  {
    title: "Diagnostics & Fault Finding",
    description:
      "Systematic inspection and fault tracing using diagnostic equipment, live data analysis, and practical testing procedures.",
    icon: "scan",
    items: [
      "Engine management diagnostics",
      "Sensor & wiring checks",
      "Electrical fault tracing",
      "Non-start investigations",
      "Battery & charging checks",
      "Live data analysis",
      "Road testing where required",
    ],
  },
  {
    title: "Servicing & Preventive Maintenance",
    description:
      "Routine maintenance carried out with attention to long-term reliability, drivability, and component condition.",
    icon: "service",
    items: [
      "Interim & full servicing",
      "Oil & filter replacement",
      "Brake fluid servicing",
      "Cooling system checks",
      "Vehicle condition inspections",
      "Maintenance scheduling advice",
      "Service interval inspections",
    ],
  },
  {
    title: "Brakes, Suspension & Steering",
    description:
      "Inspection and repair of critical handling, braking, and stability systems affecting safety and road behaviour.",
    icon: "safety",
    items: [
      "Brake pads & discs",
      "Caliper servicing",
      "Suspension arm replacement",
      "Shock absorbers & springs",
      "Bushes & drop links",
      "Steering component checks",
      "Noise & vibration diagnosis",
    ],
  },
  {
    title: "Engine, Cooling & Drivability Repairs",
    description:
      "Diagnosis and repair of engine-related faults affecting performance, reliability, overheating, and drivability.",
    icon: "engine",
    items: [
      "Oil & coolant leak diagnosis",
      "Overheating investigations",
      "Timing belt & chain work",
      "Turbocharger diagnosis",
      "Misfire diagnosis",
      "Running & performance issues",
      "Cooling system repairs",
    ],
  },
];

function ServiceIcon({ name }) {
  const common = {
    className: "services-icon",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  if (name === "scan") {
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

  if (name === "service") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M6.5 7.5h11v11.5a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V7.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M8.5 7.5V6a3.5 3.5 0 0 1 7 0v1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9 12h6M9 15.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "engine") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M7.5 8.5h9v7h-9v-7Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M6 10h1.5M6 14h1.5M16.5 10H18M16.5 14H18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M10 6.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M10 17.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "safety") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M12 3.5 19 6.5v6.2c0 4.8-3 7.8-7 9.8-4-2-7-5-7-9.8V6.5l7-3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M9.5 12.2l1.7 1.7 3.8-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg {...common} aria-hidden="true">
      <path d="M4.5 12c0-3.9 3.6-7.5 7.5-7.5S19.5 8.1 19.5 12 15.9 19.5 12 19.5 4.5 15.9 4.5 12Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 12h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 8.5v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <Section id="services">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="text-[11px] font-semibold tracking-[0.26em] text-white/50">
            SERVICES
          </div>
          <h1 className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl">
            Professional Diagnostics, Servicing & Mechanical Repair
          </h1>
          <p className="mt-5 max-w-3xl text-pretty text-base leading-relaxed text-white/75 sm:text-lg">
            We focus on proper inspection, accurate fault diagnosis, and repairs that are explained clearly before work begins. Every vehicle is assessed based on its condition,
            symptoms, and real-world use—not assumptions.
          </p>
        </div>

        <div className="mt-12">
          <div className="services-rows">
            {categories.map((c, i) => (
              <Reveal key={c.title} delayMs={i * 60}>
                <GlassCard className="services-row group">
                  <div className="services-row-inner">
                    <div className="services-row-left">
                      <span className="services-icon-wrap" aria-hidden="true">
                        <ServiceIcon name={c.icon} />
                      </span>
                      <div className="min-w-0">
                        <div className="services-row-title font-display">
                          {c.title}
                        </div>
                        <div className="services-row-desc">
                          {c.description}
                        </div>
                      </div>
                    </div>

                    <div className="services-row-right">
                      <ul className="services-row-list">
                        {c.items.map((item) => (
                          <li key={item} className="services-row-item">{item}</li>
                        ))}
                      </ul>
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

