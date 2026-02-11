"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen text-white selection:bg-bright-gold selection:text-pagani-black">
      <Navbar />

      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={181}
            imageFolderPath="/chiron"
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      <div className="relative z-20 bg-pagani-black">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}

function SpecsGrid() {
  return (
    <div className="py-24 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: "MAX SPEED", value: "420 KM/H" },
          { label: "ACCELERATION", value: "2.4 S" },
          { label: "POWER", value: "1500 HP" },
        ].map((item: { label: string; value: string }, idx: number) => (
          <div key={idx} className="p-8 border border-white/10 hover:border-pagani-gold transition-colors duration-500 group">
            <h3 className="text-sm text-gray-400 mb-2 tracking-widest">{item.label}</h3>
            <p className="text-4xl font-bold font-[family-name:var(--font-orbitron)] group-hover:text-pagani-gold transition-colors">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Features() {
  return (
    <div className="py-24 px-6 bg-carbon-gray">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 font-[family-name:var(--font-orbitron)] border-l-4 border-pagani-gold pl-4">
          TECHNOLOGICAL MASTERPIECE
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              The Bugatti Chiron is not just a car; it is an apex predator of the automotive world.
              With its quad-turbocharged W16 engine, it pushes the boundaries of physics and engineering.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Every element, from the titanium exhaust to the carbon fiber monocoque, is crafted for
              performance and luxury without compromise.
            </p>
          </div>
          <div className="h-64 bg-black/50 rounded-lg flex items-center justify-center border border-white/5">
            <span className="text-gray-500 tracking-widest uppercase">Feature Visual</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 text-center">
      <p className="text-gray-500 text-sm tracking-widest">
        © 2024 BUGATTI AUTOMOBILES. ALL RIGHTS RESERVED.
      </p>
    </footer>
  );
}
