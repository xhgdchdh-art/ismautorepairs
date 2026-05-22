import Reveal from "./Reveal";
import { Container, Section } from "./Section";
import { useState } from "react";

export default function Partners() {
  const [open, setOpen] = useState(false);

  return (
    <Section id="partners" className="partners-section">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="partners-title font-display text-balance">
            Payment Plans We Support
          </h2>
        </div>

        <div className="mt-10">
          <Reveal>
            <div className="companies-wrapper">
              <div className={["partner-item company-card", open ? "open" : ""].join(" ")}>
                <button
                  type="button"
                  className="partner-header company-header"
                  onClick={() => setOpen((v) => !v)}
                  aria-expanded={open}
                >
                  <span className="partner-name">Payment Assist</span>
                  <span className="arrow plus" aria-hidden="true">+</span>
                </button>

                <div className="partner-content">
                  <p>
                    Payment Assist provides flexible finance solutions that allow customers to spread the cost of vehicle repairs into manageable, interest-free instalments.
                    This makes essential work more accessible without compromising on quality or delaying important repairs.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

