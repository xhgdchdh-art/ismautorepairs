import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { useLayoutEffect, useMemo, useRef, useState } from "react";

export default function OrbitCarousel({
  items,
  sizePx = 500,
  speedPxPerSecond = 52,
  className = "",
}) {
  const safeItems = useMemo(() => (Array.isArray(items) ? items.slice(0, 6) : []), [items]);
  const count = safeItems.length;

  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef(null);
  const loopWidthRef = useRef(0);
  const x = useMotionValue(0);

  useLayoutEffect(() => {
    if (!trackRef.current) return;

    const el = trackRef.current;
    const update = () => {
      const w = el.scrollWidth;
      loopWidthRef.current = w > 0 ? w / 2 : 0;
      if (loopWidthRef.current > 0) {
        const current = x.get();
        const mod = ((current % -loopWidthRef.current) + -loopWidthRef.current) % -loopWidthRef.current;
        x.set(mod);
      }
    };

    update();
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    return () => ro.disconnect();
  }, [x, count]);

  useAnimationFrame((t, delta) => {
    const loopWidth = loopWidthRef.current;
    if (paused || count <= 1 || loopWidth <= 0) return;
    const deltaSeconds = delta / 1000;
    const next = x.get() - speedPxPerSecond * deltaSeconds;
    x.set(next <= -loopWidth ? next + loopWidth : next);
  });

  const loopItems = useMemo(() => [...safeItems, ...safeItems], [safeItems]);

  return (
    <section className={["w-full flex flex-col items-center justify-center py-10", className].join(" ")}>
      <div
        className="relative w-full max-w-[740px] overflow-hidden"
        style={{ width: sizePx }}
        onMouseLeave={() => setPaused(false)}
      >
        <motion.div
          ref={trackRef}
          className="flex w-max items-center gap-6 py-6"
          style={{ x }}
        >
          {loopItems.map((it, index) => {
            const realIndex = index % Math.max(1, count);
            const isActive = paused && activeIndex === realIndex;

            return (
              <motion.button
                key={`${it.id ?? it.image}-${index}`}
                type="button"
                className={[
                  "relative flex-none",
                  "h-[200px] w-[150px] sm:h-[240px] sm:w-[180px] lg:h-[280px] lg:w-[220px]",
                  "rounded-2xl overflow-hidden",
                  "cursor-pointer select-none",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow/45",
                ].join(" ")}
                whileHover={{ scale: 1.05 }}
                onMouseEnter={() => {
                  setPaused(true);
                  setActiveIndex(realIndex);
                }}
                onFocus={() => {
                  setPaused(true);
                  setActiveIndex(realIndex);
                }}
                onBlur={() => setPaused(false)}
              >
                <img
                  src={it.image}
                  alt={it.title}
                  className="h-full w-full object-cover"
                  draggable="false"
                  loading="lazy"
                />
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-10 w-full max-w-xl text-left">
        <div className="location-reviews-layout">
          <div className="map-wrapper w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-black/[0.28] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
            <iframe
              src="https://www.google.com/maps?q=Unit%204,%207%20Askews%20Farm%20Ln,%20Grays%20RM17%205XR&output=embed"
              title="ISM Auto Repairs map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block min-h-[420px] w-full border-0"
            />
          </div>

          <div className="reviews-panel">
            <p className="reviews-label">REVIEWS</p>

            <div className="review-card">
              <p className="review-stars">★★★★★</p>
              <p className="review-text">
                “Clear diagnosis, no guessing, and the repair was done properly. Straightforward service and proper communication throughout.”
              </p>
              <p className="review-author">– Customer review</p>
            </div>

            <div className="review-card">
              <p className="review-stars">★★★★★</p>
              <p className="review-text">
                “Very helpful and honest. Explained the fault, sorted the issue, and the car has been driving properly since.”
              </p>
              <p className="review-author">– Customer review</p>
            </div>

            <a
              href="https://maps.app.goo.gl/EzRafebNagvYv8tSA"
              target="_blank"
              rel="noreferrer"
              className="reviews-link"
            >
              View all on Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

