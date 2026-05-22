import Reveal from "./Reveal";
import { Container, GlassCard, Section } from "./Section";

const items = [
  {
    title: "Inspection before recommendation",
    desc: "No major recommendation should be made before the vehicle is assessed and the likely fault path is understood.",
  },
  {
    title: "Transparent scope of work",
    desc: "Customers should know what is being checked, what is being fitted, and where additional faults or limitations are found during the job.",
  },
  {
    title: "Practical road-use focus",
    desc: "Repairs and calibration decisions should suit the condition of the vehicle and the way it is actually used, not just a best-case scenario.",
  },
  {
    title: "Documentation mindset",
    desc: "A proper workshop leaves a record of diagnosis, findings, and the work carried out so future decisions are easier and cleaner.",
  },
];

export default function InsuranceCompliance() {
  return (
    <Section id="compliance" className="border-y border-white/[0.05]">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="text-[11px] font-semibold tracking-[0.26em] text-white/50">
            CUSTOMER STANDARDS
          </div>
          <h2 className="font-display mt-5 text-balance text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-4xl">
            The kind of expectations customers should have from a serious repair workshop.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delayMs={i * 60}>
              <GlassCard className="p-6">
                <div className="font-display text-base font-semibold tracking-[-0.02em] text-white/90">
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
