import { useMemo, useState } from "react";

export default function OrbitingImageCarousel({
  items,
  radiusPx = 180,
  secondsPerOrbit = 18,
  className = "",
}) {
  const safeItems = useMemo(() => (Array.isArray(items) ? items.slice(0, 6) : []), [items]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeItem = safeItems[activeIndex] ?? safeItems[0];
  const count = safeItems.length;

  return (
    <section className={["orbit-section", className].join(" ")}>
      <div
        className={["orbit-stage", paused ? "is-paused" : ""].join(" ")}
        style={{
          ["--orbit-radius"]: `${radiusPx}px`,
          ["--orbit-seconds"]: `${secondsPerOrbit}s`,
        }}
        onMouseLeave={() => {
          setPaused(false);
          setActiveIndex((i) => (Number.isFinite(i) ? i : 0));
        }}
      >
        <div className="orbit-ring">
          {safeItems.map((it, i) => {
            const angle = (360 / Math.max(1, count)) * i;
            const isActive = i === activeIndex && paused;

            return (
              <button
                key={`${it.src}-${i}`}
                type="button"
                className={["orbit-card", isActive ? "is-active" : ""].join(" ")}
                style={{ ["--orbit-angle"]: `${angle}deg` }}
                onMouseEnter={() => {
                  setPaused(true);
                  setActiveIndex(i);
                }}
                onFocus={() => {
                  setPaused(true);
                  setActiveIndex(i);
                }}
                onBlur={() => setPaused(false)}
                aria-label={it.title}
              >
                <img
                  src={it.src}
                  alt={it.alt ?? it.title}
                  className="orbit-image"
                  style={{ objectPosition: it.objectPosition ?? "50% 50%" }}
                  draggable="false"
                  loading="lazy"
                />
                <div className="orbit-card-glow" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="orbit-info-box">
        <div className="orbit-info-kicker">WORKSHOP GALLERY</div>
        <h3 className="orbit-info-title">{activeItem?.title}</h3>
        <p className="orbit-info-desc">{activeItem?.description}</p>
      </div>
    </section>
  );
}

