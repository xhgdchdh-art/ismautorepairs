import Reveal from "./Reveal";
import { Container, GlassCard, Section } from "./Section";

const items = [
  {
    title: "Straight diagnosis",
    desc: "We offer advanced diagnostics free of charge when you choose to carry out the repair with us. Using modern VHC (Vehicle Health Check) systems, we provide clear visual evidence including photos, videos, and detailed reports so you can fully understand the condition of your vehicle. Every fault is explained properly — no guesswork, no unnecessary parts, just accurate information you can trust.",
  },
  {
    title: "Built for problem cars",
    desc: "We specialise in diagnosing and repairing problematic vehicles that many garages are unwilling to take on. From ongoing faults and repeated failed repairs to complex drivability issues, we approach each case with method, patience, and technical expertise. No guesswork — just structured diagnostics and proper solutions where others have given up.",
  },
  {
    title: "Results that make sense",
    desc: "Our focus is simple — reliable repairs that actually fix the problem. We don’t patch faults or replace parts blindly; every job is completed with the aim of restoring the vehicle to proper working condition. The result is a car that drives as it should, with work carried out correctly, explained clearly, and built to last.",
  },
];

export default function WhyUs() {
  return (
    <Section id="why">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="text-[11px] font-semibold tracking-[0.26em] text-white/50">
            WHY ISM AUTO REPAIRS
          </div>
          <h2 className="font-display mt-5 text-balance text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-4xl">
            Not just a parts-fitting garage. A workshop that starts with the fault itself.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delayMs={i * 60}>
              <GlassCard className="h-full p-6 transition duration-300 hover:border-cyan-glow/18 hover:shadow-glow-cyan">
                <div className="font-display text-lg font-semibold tracking-[-0.02em] text-white/90">
                  {it.title}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/62">
                  {it.desc}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
