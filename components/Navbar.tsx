"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 ${isScrolled
          ? "bg-pagani-black/80 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold tracking-widest text-white font-[family-name:var(--font-orbitron)]">
          BUGATTI
        </span>
      </div>

      <button className="px-6 py-2 text-sm font-bold tracking-widest text-pagani-black bg-white hover:bg-bright-gold transition-colors duration-300 font-[family-name:var(--font-orbitron)] clipped-corner">
        INQUIRE
      </button>

      <style jsx>{`
        .clipped-corner {
          clip-path: polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%);
        }
      `}</style>
    </motion.nav>
  );
}
