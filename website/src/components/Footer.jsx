import { INTAKE_FORM_URL } from "../constants/links";
import Reveal from "./Reveal";
import { Container, GlassCard } from "./Section";

export default function Footer() {
  return (
    <footer id="footer" className="relative pb-12">
      <Container>
        <Reveal>
          <GlassCard className="overflow-hidden">
            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-3">
                  <img
                    src="/images/logo.png"
                    alt="ISM Auto Repairs logo"
                    className="brand-logo"
                  />
                  <div>
                    <div className="font-display text-sm font-semibold tracking-wide text-white/95">
                      ISM Auto Repairs
                    </div>
                    <div className="text-[10px] font-semibold tracking-[0.28em] text-white/75">
                      REPAIRS · DIAGNOSTICS · SERVICING
                    </div>
                  </div>
                </div>

                <p className="mt-5 max-w-md text-sm leading-[1.5] text-white/85">
                  Advanced diagnostics without the premium price — precise, honest, and built around real results.
                  {" "}
                  ISM Auto Repairs offers a professional yet family-friendly environment where quality work, clear communication, and trust come first.
                  {" "}
                  All this — and often more affordable than other independent garages.
                </p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.24em] text-white/75">
                    CONTACT
                  </div>
                  <div className="mt-3 space-y-3 text-sm text-white/85">
                    <div>
                      <div className="text-[10px] font-semibold tracking-[0.22em] text-white/75">
                        PHONE
                      </div>
                      <div className="mt-1 text-white/85">
                        +44 7915 124891
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold tracking-[0.22em] text-white/75">
                        EMAIL
                      </div>
                      <div className="mt-1 text-white/85">
                        info@ismautorepairs.com
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold tracking-[0.22em] text-white/75">
                        ADDRESS
                      </div>
                      <div className="mt-1 text-white/85">
                        Unit 4, 7 Askews Farm Ln, Grays RM17 5XR
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold tracking-[0.24em] text-white/75">
                    OPENING HOURS
                  </div>
                  <div className="mt-3 space-y-2 text-sm text-white/85">
                    <div className="flex items-center justify-between gap-4">
                      <span>Mon–Fri</span>
                      <span className="text-white/75">08:00–18:00</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Saturday</span>
                      <span className="text-white/75">08:00–15:00</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span>Sunday</span>
                      <span className="text-white/75">Closed</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-semibold tracking-[0.24em] text-white/75">
                    NAVIGATION
                  </div>
                  <div className="mt-3 space-y-2 text-sm text-white/85">
                    <a className="block transition hover:text-white" href="#categories">
                      Services
                    </a>
                    <a className="block transition hover:text-white" href="#featured">
                      How we work
                    </a>
                    <a
                      className="block transition hover:text-white"
                      href={INTAKE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book an inspection
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-bottom flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-5 text-[10px] font-semibold tracking-[0.2em] text-white/75 sm:px-10">
              <span>© 2026 ISM Auto Repairs</span>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <span className="text-white/75">
                  Terms · Pricing · Warranty details available on request
                </span>
                <a
                  href="https://www.facebook.com/people/ISM-Auto-Repairs/61587048262261/?locale=en_GB"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-facebook-btn"
                >
                  Facebook
                </a>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </Container>
    </footer>
  );
}
