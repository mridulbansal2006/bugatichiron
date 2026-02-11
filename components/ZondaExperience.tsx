"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

interface ZondaExperienceProps {
  scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
  // Phase 1: Hero (0 - 0.33)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.33], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.2, 0.33], [0, 0, -50]);
  const heroScale = useTransform(scrollYProgress, [0, 0.33], [1, 0.9]);

  // Phase 2: Design (0.33 - 0.66)
  const designOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.33, 0.5, 0.63, 0.66],
    [0, 1, 1, 1, 0]
  );
  const designY = useTransform(
    scrollYProgress,
    [0.3, 0.33, 0.63, 0.66],
    [50, 0, 0, -50]
  );

  // Phase 3: Engine (0.66 - 1.0)
  const engineOpacity = useTransform(scrollYProgress, [0.63, 0.66, 0.9], [0, 1, 1]);
  const engineX = useTransform(scrollYProgress, [0.63, 0.66], [50, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center items-center">
      {/* HERO SECTION */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
        className="absolute w-full h-full flex flex-col items-center justify-center text-center"
      >
        <h1 className="text-[12vw] leading-none font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 font-[family-name:var(--font-orbitron)] tracking-tighter mix-blend-overlay">
          {carData.hero.title}
        </h1>
        <div className="mt-8 flex flex-col items-center gap-4">
          <h2 className="text-2xl tracking-[0.2em] text-pagani-gold border-t border-b border-pagani-gold/30 px-8 py-2">
            {carData.hero.price}
          </h2>
          <span className="text-white/50 text-xs tracking-widest uppercase">
            Hyper Sport
          </span>
        </div>
      </motion.div>

      {/* DESIGN SECTION */}
      <motion.div
        style={{ opacity: designOpacity, y: designY }}
        className="absolute w-full max-w-4xl px-8 flex flex-col md:flex-row items-center md:items-end justify-between"
      >
        <div className="md:w-1/2 p-6 bg-black/40 backdrop-blur-md border border-white/10 rounded-lg">
          <h2 className="text-4xl font-bold mb-4 gradient-text font-[family-name:var(--font-orbitron)] text-white">
            {carData.design.title}
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed font-[family-name:var(--font-rajdhani)]">
            {carData.design.description}
          </p>
        </div>
      </motion.div>

      {/* ENGINE SECTION */}
      <motion.div
        style={{ opacity: engineOpacity, x: engineX }}
        className="absolute right-0 top-0 bottom-0 w-full md:w-1/3 p-12 flex flex-col justify-center bg-gradient-to-l from-black/80 to-transparent"
      >
        <div className="text-right space-y-8 border-r-2 border-pagani-gold pr-8">
          <div>
            <h3 className="text-pagani-gold text-lg uppercase tracking-widest mb-1">Engine</h3>
            <p className="text-4xl font-bold font-[family-name:var(--font-orbitron)]">{carData.engine.specs.type}</p>
          </div>
          <div>
            <h3 className="text-pagani-gold text-lg uppercase tracking-widest mb-1">Power</h3>
            <p className="text-4xl font-bold font-[family-name:var(--font-orbitron)]">{carData.engine.specs.horsepower}</p>
          </div>
          <div>
            <h3 className="text-pagani-gold text-lg uppercase tracking-widest mb-1">0-100 KM/H</h3>
            <p className="text-4xl font-bold font-[family-name:var(--font-orbitron)]">{carData.engine.specs.acceleration}</p>
          </div>
          <div>
            <h3 className="text-pagani-gold text-lg uppercase tracking-widest mb-1">Torque</h3>
            <p className="text-4xl font-bold font-[family-name:var(--font-orbitron)]">{carData.engine.specs.torque}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
