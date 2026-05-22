import Reveal from "./Reveal";
import { Container, GlassCard, Section } from "./Section";

const categories = [
  {
    title: "Transmission & Drivetrain Systems",
    items: [
      "Clutch system replacement",
      "Gearbox diagnostics",
      "Gear slipping & shift quality faults",
      "DSG & automatic transmission servicing",
      "Driveshaft & differential inspection",
    ],
  },
  {
    title: "Suspension & Ride Control",
    items: [
      "Shock absorber replacement",
      "Springs & suspension arm replacement",
      "Bushes, ball joints & drop links",
      "Ride height & knocking diagnosis",
      "Wheel alignment checks",
    ],
  },
  {
    title: "Engine Diagnostics & Performance",
    items: [
      "Engine diagnostics & fault finding",
      "Timing chain / belt replacement",
      "Turbocharger diagnosis & repair",
      "Oil leaks & overheating diagnosis",
      "Misfires & performance issues",
    ],
  },
  {
    title: "Steering & Control Systems",
    items: [
      "Steering rack repair/replacement",
      "Power steering fault diagnosis",
      "EPS (electric steering) diagnostics",
      "Track rods & steering components",
      "Steering noise & stiffness diagnosis",
    ],
  },
];

export default function Categories() {
  return (
    <Section id="categories">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="text-[11px] font-semibold tracking-[0.26em] text-white/50">
            SERVICES
          </div>
          <h2 className="font-display mt-5 text-balance text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-4xl">
            Workshop support for the faults customers actually struggle with.
          </h2>
        </div>

        <div className="mt-10 flex flex-nowrap items-stretch gap-8 overflow-x-auto pb-2.5 scroll-smooth scrollbar-none">
          {categories.map((c, i) => (
            <Reveal key={c.title} delayMs={i * 60}>
              <GlassCard className="services-card group h-full min-w-[320px] max-w-[340px] flex-[0_0_340px]">
                <div className="services-accent" aria-hidden="true" />
                <div className="relative flex h-full flex-col justify-start">
                  <div className="mt-4 flex items-start">
                    <div className="services-title clamp-2 font-display">
                      {c.title}
                    </div>
                  </div>
                  <ul className="mt-4">
                    {c.items.map((item) => (
                      <li key={item} className="list-item">{item}</li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
