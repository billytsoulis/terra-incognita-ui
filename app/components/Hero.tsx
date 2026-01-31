// File Path: terra-incognita/app/components/Hero.tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Hook to track scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax effect: The image moves slower than the scroll
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  // Opacity fade: The text fades out as you scroll down
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      
      {/* 1. The "Light" Background Image (The Promise) */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        {/* --- LOCAL NEXT.JS VERSION (UNCOMMENT THIS BLOCK LOCALLY) --- */}
        <Image 
            src="/main/hero-bg.avif" 
            alt="Utopian Greek Landscape"
            fill
            className="object-cover"
            priority={true}
            quality={90} 
        />
       

        {/* --- PREVIEW VERSION (DELETE THIS BLOCK LOCALLY) --- */}
        {/* <img 
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2668&auto=format&fit=crop"
            alt="Utopian Greek Landscape"
            className="absolute inset-0 w-full h-full object-cover"
        /> */}

        {/* Overlay to ensure text readability until interaction */}
        {/* z-10 ensures this sits ON TOP of the image */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply z-10" />
      </motion.div>

      {/* 2. The Content (Floating above) */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-sm md:text-base tracking-[0.3em] text-gray-300 uppercase mb-4"
        >
          Project Odyssey
        </motion.p>

        <motion.h1 
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-bold tracking-tighter text-white mix-blend-overlay"
        >
          TERRA<br />LIGHT
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12"
        >
            <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed">
                From the obsidian void to the utopian light. <br/>
                <span className="opacity-60 text-sm mt-2 block">SCROLL TO BEGIN ASCENT</span>
            </p>
        </motion.div>
      </motion.div>

      {/* 3. Decorative "Frame" (The Dark Window) */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[var(--bg-void)] to-transparent pointer-events-none z-30" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--bg-void)] to-transparent pointer-events-none z-30" />
    </div>
  );
}