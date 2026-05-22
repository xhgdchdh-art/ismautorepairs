import Reveal from "./Reveal";
import { Container, GlassCard, Section } from "./Section";

export default function Manifesto() {
  return (
    <Section id="manifesto">
      <Container>
        <Reveal>
          <GlassCard className="relative overflow-hidden p-8 sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_15%_20%,rgba(34,211,238,0.14),transparent_58%),radial-gradient(800px_480px_at_92%_70%,rgba(6,182,212,0.10),transparent_55%)]" />
            <div className="relative">
              <div className="text-[11px] font-semibold tracking-[0.26em] text-white/45">
                WORKSHOP PHILOSOPHY
              </div>
              <h2 className="font-display mt-5 text-balance text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-4xl">
                Good workshop work is quiet, methodical, and proven by the way the car leaves.
              </h2>
              <p className="mt-5 max-w-3xl text-pretty text-sm leading-relaxed text-white/62 sm:text-base">
                We are not interested in dressing up guesswork as expertise. The standard is simple:
                inspect properly, communicate clearly, fix what is actually wrong, and hand the vehicle back
                in a condition that makes sense for real road use. Whether the job is routine maintenance or
                a more involved drivability issue, the goal stays the same — fewer assumptions and better outcomes.
              </p>
            </div>
          </GlassCard>
        </Reveal>
      </Container>
    </Section>
  );
}
