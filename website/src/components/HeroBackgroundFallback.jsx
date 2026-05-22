import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function HeroBackgroundFallback({ className = "" }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div
      aria-hidden="true"
      className={[
        "absolute inset-0",
        reduced ? "hero-fallback-static" : "hero-fallback-animated",
        className,
      ].join(" ")}
    />
  );
}

