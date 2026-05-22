import Reveal from "./Reveal";
import { Container, GlassCard, Section } from "./Section";

const VHC_URL = "https://vhc.report/xjpkiju/L10FYT";

export default function VHCSection() {
  return (
    <Section id="vhc">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="text-[11px] font-semibold tracking-[0.26em] text-white/50">
            INSPECTION REPORTING
          </div>
          <h2 className="font-display mt-5 text-balance text-3xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-4xl">
            Example of Vehicle Health Check (VHC)
          </h2>
        </div>

        <div className="mt-10">
          <Reveal>
            <GlassCard className="vhc-panel p-0">
              <div className="vhc-grid">
                <div className="vhc-copy">
                  <p className="vhc-lead">
                    A VHC is a full vehicle inspection completed with supporting photos and videos, so you can see what we see.
                  </p>

                  <div className="vhc-points">
                    <div className="vhc-point">
                      <div className="vhc-point-title">What we check</div>
                      <p className="vhc-point-text">
                        Brakes, suspension, tyres, steering components, fluid leaks, engine bay checks, underbody condition, and the key safety items that affect drivability and
                        reliability.
                      </p>
                    </div>

                    <div className="vhc-point">
                      <div className="vhc-point-title">How you receive results</div>
                      <p className="vhc-point-text">
                        A digital report that includes images/videos and clear notes, so you can review it on your phone and make informed decisions.
                      </p>
                    </div>

                    <div className="vhc-point">
                      <div className="vhc-point-title">Why it helps</div>
                      <p className="vhc-point-text">
                        Transparency first. No hidden work, no pressure—just evidence-backed recommendations and a clear plan based on the condition of your vehicle.
                      </p>
                    </div>
                  </div>

                  <div className="vhc-cta">
                    Every inspection includes a full digital VHC report with photos and videos.
                  </div>

                  <div className="vhc-action">
                    <a className="vhc-action-btn" href={VHC_URL} target="_blank" rel="noreferrer">
                      Open Example VHC Report
                    </a>
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

