import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { INTAKE_FORM_URL } from "../constants/links";

const links = [
  { href: "/services", label: "SERVICES", route: true },
  { href: "#credentials", label: "APPROACH" },
  { href: "/why-us", label: "WHY US", route: true },
  { href: "/process", label: "PROCESS", route: true },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-fixed-header
      className={[
        "fixed left-0 right-0 top-0 z-50 transition-[transform,opacity] duration-500",
        scrolled
          ? "translate-y-0 opacity-100"
          : "translate-y-0 opacity-100",
      ].join(" ")}
    >
      <nav className="mx-auto w-full max-w-[92rem] px-5 py-4 sm:px-8 lg:px-10">
        <div
          className={[
            "glass-surface flex items-center justify-between gap-6 px-4 py-3 sm:px-5",
            "rounded-[20px]",
            scrolled ? "shadow-[0_18px_55px_rgba(0,0,0,0.72)]" : "shadow-[0_10px_30px_rgba(0,0,0,0.48)]",
          ].join(" ")}
        >
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow/40"
          >
            <img
              src="/images/logo.png"
              alt="ISM Auto Repairs logo"
              className="brand-logo"
            />
            <div className="leading-tight">
              <div className="font-display text-sm font-semibold tracking-wide text-white/95">
                ISM Auto Repairs
              </div>
              <div className="text-[10px] font-semibold tracking-[0.28em] text-white/75">
                REPAIR · DIAGNOSTICS · PERFORMANCE
              </div>
            </div>
          </a>

          <div className="-mx-1 flex max-w-[min(100%,420px)] flex-1 items-center gap-0.5 overflow-x-auto px-1 scrollbar-none md:max-w-none md:justify-center">
            {links.map((l) => (
              l.route ? (
                <NavLink
                  key={l.href}
                  to={l.href}
                  className={({ isActive }) => [
                    "shrink-0 rounded-xl px-2.5 py-2 text-[10px] font-semibold tracking-[0.16em] transition sm:px-3 sm:text-xs",
                    isActive
                      ? "bg-cyan-glow/12 text-white ring-1 ring-cyan-glow/25"
                      : "text-white/85 hover:bg-white/[0.04] hover:text-white",
                  ].join(" ")}
                >
                  {l.label}
                </NavLink>
              ) : (
                <a
                  key={l.href}
                  href={location.pathname === "/" ? l.href : `/${l.href}`}
                  className="shrink-0 rounded-xl px-2.5 py-2 text-[10px] font-semibold tracking-[0.16em] text-white/85 transition hover:bg-white/[0.04] hover:text-white sm:px-3 sm:text-xs"
                >
                  {l.label}
                </a>
              )
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#footer"
              className="hidden rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-xs font-semibold tracking-[0.16em] text-white/85 transition hover:border-cyan-glow/18 hover:bg-white/[0.04] hover:text-white sm:inline-flex"
            >
              CONTACT
            </a>
            <a
              href={INTAKE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-cyan-glow/28 bg-cyan-glow/10 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-cyan-glow shadow-[0_10px_30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)] transition-[transform,background,box-shadow,border-color] hover:scale-[1.03] hover:border-cyan-glow/40 hover:bg-cyan-glow/16 hover:shadow-[0_10px_30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05),0_0_20px_rgba(0,255,255,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow/45"
            >
              BOOK NOW
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
