export function Container({ className = "", children }) {
  return (
    <div
      className={[
        // Wider, more premium layout on desktop without breaking mobile.
        "mx-auto w-full max-w-[92rem] px-5 sm:px-8 lg:px-10",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

export function Section({ id, className = "", children }) {
  return (
    <section
      id={id}
      className={["relative py-20 sm:py-24", className].join(" ")}
    >
      {children}
    </section>
  );
}

export function SectionHeader({ kicker, title, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-4xl text-center">
      {kicker ? (
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold tracking-[0.26em] text-white/60 shadow-soft backdrop-blur-md">
          <span className="h-1 w-1 rounded-full bg-cyan-glow shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          {kicker}
        </div>
      ) : null}
      <h2 className="font-display mt-6 text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-white/60 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function GlassCard({ className = "", children }) {
  return (
    <div
      className={[
        "glass-surface rounded-[18px]",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
