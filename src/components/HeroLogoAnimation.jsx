import { motion as Motion } from "motion/react";

import logo from "../imports/new-logo.png";

export default function HeroLogoAnimation() {
  return (
    <Motion.img
      src={logo}
      alt="ISM AUTOS"
      className="w-[220px] sm:w-[240px] md:w-[280px] lg:w-[300px] h-auto object-contain block"
      style={{
        transformStyle: "preserve-3d",
        perspective: "1200px",
        filter: "drop-shadow(0 0 20px rgba(34,211,238,0.4))",
      }}
      initial={{
        x: -600,
        y: -400,
        rotateY: -180,
        rotateX: 45,
        scale: 0.3,
        opacity: 0,
      }}
      animate={{
        x: 0,
        y: 0,
        rotateY: 720,
        rotateX: 0,
        scale: 1,
        opacity: 1,
      }}
      transition={{
        duration: 1.8,
        ease: [0.34, 1.56, 0.64, 1],
        rotateY: { duration: 1.6, ease: [0.25, 0.46, 0.45, 0.94] },
        rotateX: { duration: 1.4 },
      }}
    />
  );
}

