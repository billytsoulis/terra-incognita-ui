// File Path: terra-incognita/app/components/MissionBrief.tsx
'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';

const missionStatement = "THE WEB IS NOT A FLAT SURFACE. IT IS A DEPTH. WE DIVE WHERE OTHERS SCROLL. WE BUILD WORLDS, NOT PAGES.";

export default function MissionBrief() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress across this specific section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.5"] // Starts lighting up when section is 90% visible
  });

  const words = missionStatement.split(" ");

  return (
    <section ref={containerRef} className="min-h-[60vh] flex items-center justify-center bg-[var(--bg-void)] px-6 py-24">
      <div className="max-w-6xl mx-auto">
         {/* Semantic Header for SEO, visually hidden or integrated */}
         <p className="sr-only">{missionStatement}</p>
         
         <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-x-8 md:gap-y-4">
           {words.map((word, i) => {
             const start = i / words.length;
             const end = start + (1 / words.length);
             return (
               <Word key={i} progress={scrollYProgress} range={[start, end]}>
                 {word}
               </Word>
             );
           })}
         </div>
      </div>
    </section>
  );
}

// Sub-component to handle individual word opacity
// This prevents hook rule violations inside loops
const Word = ({ children, progress, range }: { children: string, progress: MotionValue<number>, range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.1, 1]);
  
  return (
    <motion.span 
      style={{ opacity }}
      className="text-3xl md:text-6xl lg:text-7xl font-bold text-white uppercase tracking-tighter transition-colors duration-200"
    >
      {children}
    </motion.span>
  );
}