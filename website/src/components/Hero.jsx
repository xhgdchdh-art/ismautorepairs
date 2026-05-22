import { Container } from "./Section";
import { INTAKE_FORM_URL } from "../constants/links";
import logo from "../imports/new-logo.png";

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <Container className="hero-container">
        <div className="hero-inner">
          <img src={logo} alt="ISM AUTOS" className="hero-logo" draggable="false" />
          <a
            href={INTAKE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-book-btn inline-flex items-center justify-center rounded-full border border-cyan-glow/28 bg-cyan-glow/10 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-cyan-glow shadow-[0_10px_30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)] transition-[transform,background,box-shadow,border-color] hover:scale-[1.03] hover:border-cyan-glow/40 hover:bg-cyan-glow/16 hover:shadow-[0_10px_30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05),0_0_20px_rgba(0,255,255,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow/45 sm:text-sm"
          >
            BOOK VEHICLE IN
          </a>
        </div>
      </Container>
    </section>
  );
}
