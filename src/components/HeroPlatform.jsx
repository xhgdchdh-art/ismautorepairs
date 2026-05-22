export default function HeroPlatform({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={["hero-platform-wrap", className].join(" ")}
    >
      <div className="hero-platform hero-platform--front" />
    </div>
  );
}

