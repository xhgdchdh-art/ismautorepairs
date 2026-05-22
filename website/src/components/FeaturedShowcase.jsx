import Reveal from "./Reveal";
import { Container, GlassCard, Section } from "./Section";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";

const reviews = [
  {
    text: "This place is very thorough with the service they provide. They keep you updated at every stage while your car is in their care. Max was extremely helpful and professional when assisting me. While I was waiting, I was impressed by how they treated all their customers—very informative and never leaving any questions unanswered. I’m really pleased with the service and will definitely be coming back. Thanks for getting my 2019 Sprinter running like new. Keep up the great work, lads!",
    author: "Denis Popovich",
    source: "Facebook",
  },
  {
    text: "Had a great experience with this garage. I bought my 2018 Volkswagen Golf 2.0L petrol in after noticing the car was struggling to start and occasionally cutting out while driving which was really worrying. The mechanic carried out a proper check and quickly diagnosed a fault with the crankshaft sensor. Everything was explained clearly, and I appreciated how straightforward and honest the whole process was. The faulty sensor was replaced and the car was tested to make sure everything was working as it should. After the repair the car starts perfectly and runs smoothly again with no more issues. Very professional honest and friendly service. Highly recommended.",
    author: "Jag War",
    source: "Facebook",
  },
  {
    text: "Had a great experience with this garage. I bought my Volvo S90 2016 2.0 L Diesel in after noticing a loss of power and whistling noise when accelerating and the car just didn’t feel as responsive as it should. Mechanics carried out a proper check and quickly diagnosed an issue with the turbocharger. Everything was explained clearly and I was kept informed throughout the process which gave me confidence in the work being done. The turbo was replaced and fitted properly with all checks completed before handing the car back. After the repairs the difference is huge the car pulls strongly again and drives like new no more noise and performance is back to normal. Very profesional honest and friendly service. Highly recommended.",
    author: "Chris Mateescu",
    source: "Facebook",
  },
  {
    text: "Had all 4 corners done disks and pads. Staff were very welcoming. Had a problem with squeaking after getting car back but they said bring it down and we will check over to make sure everything is sound. Offered plenty of solutions. Overall good experience.",
    author: "Billy Collins",
    source: "Facebook",
  },
];

const loopedReviews = [...reviews, ...reviews];

export default function FeaturedShowcase() {
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const row1LoopWidthRef = useRef(0);
  const row2LoopWidthRef = useRef(0);
  const xRow1 = useMotionValue(0);
  const xRow2 = useMotionValue(0);

  useLayoutEffect(() => {
    const update = (ref, widthRef, x) => {
      if (!ref.current) return;
      const w = ref.current.scrollWidth;
      widthRef.current = w > 0 ? w / 2 : 0;
      if (widthRef.current > 0) {
        const current = x.get();
        x.set(current % widthRef.current);
      }
    };

    update(row1Ref, row1LoopWidthRef, xRow1);
    update(row2Ref, row2LoopWidthRef, xRow2);

    const ro = new ResizeObserver(() => {
      update(row1Ref, row1LoopWidthRef, xRow1);
      update(row2Ref, row2LoopWidthRef, xRow2);
    });

    if (row1Ref.current) ro.observe(row1Ref.current);
    if (row2Ref.current) ro.observe(row2Ref.current);
    return () => ro.disconnect();
  }, [xRow1, xRow2]);

  useAnimationFrame((t, delta) => {
    if (reviewsPaused) return;
    const dt = delta / 1000;

    const w1 = row1LoopWidthRef.current;
    const w2 = row2LoopWidthRef.current;

    if (w1 > 0) {
      const next = xRow1.get() - 52 * dt;
      xRow1.set(next <= -w1 ? next + w1 : next);
    }

    if (w2 > 0) {
      const next = xRow2.get() + 46 * dt;
      xRow2.set(next >= 0 ? next - w2 : next);
    }
  });

  return (
    <Section id="featured" className="border-y border-white/[0.05]">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <div className="location-block">
                <div className="location-header">
                  <p className="location-label">OUR LOCATION</p>
                  <h3 className="location-title">ISM Auto Repairs</h3>
                  <p className="location-address">Unit 4, 7 Askews Farm Ln, Grays RM17 5XR</p>
                  <p className="location-phone">+44 7915 124891</p>
                </div>

                <div className="location-map-wrapper">
                  <iframe
                    className="location-map-frame"
                    src="https://maps.google.com/maps?q=Unit%204%2C%207%20Askews%20Farm%20Ln%2C%20Grays%20RM17%205XR&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    title="ISM Auto Repairs Location"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="map-button-wrapper">
                  <a
                    href="https://maps.app.goo.gl/EzRafebNagvYv8tSA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-button"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <div className="relative w-full min-w-0 p-4 sm:p-6">
                <div className="reviews-panel w-full min-w-0 max-w-[720px]">
                  <p className="reviews-label">REVIEWS</p>

                  <div
                    className="reviews-wrapper"
                    onMouseEnter={() => setReviewsPaused(true)}
                    onMouseLeave={() => setReviewsPaused(false)}
                  >
                    <motion.div ref={row1Ref} className="reviews-row row-1" style={{ x: xRow1 }}>
                      {loopedReviews.map((review, index) => (
                        <div className="review-card" key={`r1-${review.author}-${index}`}>
                          <div className="review-stars">★★★★★</div>
                          <p className="review-text">{review.text}</p>
                          <p className="review-author">— {review.author}</p>
                          <p className="review-source">{review.source}</p>
                        </div>
                      ))}
                    </motion.div>

                    <motion.div ref={row2Ref} className="reviews-row row-2" style={{ x: xRow2 }}>
                      {loopedReviews.map((review, index) => (
                        <div className="review-card" key={`r2-${review.author}-${index}`}>
                          <div className="review-stars">★★★★★</div>
                          <p className="review-text">{review.text}</p>
                          <p className="review-author">— {review.author}</p>
                          <p className="review-source">{review.source}</p>
                        </div>
                      ))}
                    </motion.div>
                  </div>

                  <a
                    href="https://maps.app.goo.gl/EzRafebNagvYv8tSA"
                    target="_blank"
                    rel="noreferrer"
                    className="reviews-link"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
