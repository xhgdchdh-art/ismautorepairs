import { motion } from "motion/react";

import logo from "../imports/ChatGPT_Image_Apr_21,_2026,_09_50_54_AM.png";

export default function Landing() {
  return (
    <main className="min-h-screen w-full bg-[#020607] text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-6 py-24">
        <div className="flex w-full flex-col items-center justify-center gap-12 md:flex-row md:items-center md:gap-16">
          <motion.img
            src={logo}
            alt="ISM AUTOS"
            className="-ml-32 h-96 w-96"
            style={{
              transformStyle: "preserve-3d",
              perspective: "1200px",
              filter:
                "drop-shadow(0 25px 50px rgba(0,0,0,0.3)) contrast(1.1) saturate(1.2)",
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

          <motion.div
            className="max-w-md rounded-3xl p-8"
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            style={{
              background: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(6,182,212,0.3)",
              boxShadow:
                "0 8px 32px 0 rgba(0,0,0,0.37), inset 0 1px 1px rgba(6,182,212,0.1)",
            }}
          >
            <h1 className="text-4xl font-bold text-cyan-400">Welcome to ISM AUTOS</h1>
            <p className="mt-4 text-lg text-cyan-300">
              Premium automotive solutions — diagnostics-led repairs, clean mechanical work, and clear
              communication from first inspection to handover.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

