// File Path: terra-incognita/app/components/DestinationGrid.tsx
'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
// import Image from 'next/image'; // UNCOMMENT LOCALLY

const projects = [
  {
    id: '01',
    title: 'THE OASIS',
    category: 'Hospitality // WebGL',
    coordinates: '37.9838° N, 23.7275° E',
    image: 'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1200&auto=format&fit=crop', // Replace with your "Oasis" AI Image
    description: 'A futuristic open-air luxury hotel lobby with anti-gravity fountains.'
  },
  {
    id: '02',
    title: 'NIGHT LIFE',
    category: 'Events // React Three Fiber',
    coordinates: '36.3932° N, 25.4615° E',
    image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=1200&auto=format&fit=crop', // Replace with your "Beach Bar" AI Image
    description: 'Interactive booking platform for exclusive island events.'
  },
  {
    id: '03',
    title: 'AERO-PORT',
    category: 'Travel // Next.js',
    coordinates: '40.6401° N, 22.9444° E',
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=1200&auto=format&fit=crop', // Replace with your "Airport" AI Image
    description: 'Real-time flight tracking with cinematic 3D visualizations.'
  },
  {
    id: '04',
    title: 'GASTRONOMY',
    category: 'Culture // GSAP',
    coordinates: '35.5138° N, 24.0180° E',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop', // Replace with your "Feast" AI Image
    description: 'Immersive storytelling for Mediterranean culinary experiences.'
  }
];

export default function DestinationGrid() {
  return (
    <section className="relative z-30 min-h-screen py-24 px-4 bg-[var(--bg-void)]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-b border-white/10 pb-8 flex flex-col md:flex-row justify-between items-end">
            <div>
                <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600 font-[Manrope]">
                    ARCHIVES
                </h2>
                <p className="text-[var(--text-muted)] font-mono mt-2 tracking-widest text-sm">
                    // DECRYPTING SECURE FILES...
                </p>
            </div>
            <div className="hidden md:block text-right">
                <p className="text-xs text-gray-500 font-mono">
                    SYSTEM_STATUS: ONLINE<br/>
                    LATENCY: 12ms
                </p>
            </div>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <DestinationCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DestinationCard({ project }: { project: any }) {
  return (
    <motion.div 
      className="group relative h-[400px] w-full overflow-hidden rounded-xl border border-white/5 bg-[var(--bg-surface)] cursor-pointer"
      initial="initial"
      whileHover="hover"
    >
        {/* 1. THE LIGHT (Background Image) - Revealed on Hover */}
        <div className="absolute inset-0 z-0">
            {/* --- LOCAL NEXT.JS VERSION (UNCOMMENT LOCALLY) --- */}
            {/* <Image 
                src={project.image} 
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
            /> */}

            {/* --- PREVIEW VERSION (DELETE LOCALLY) --- */}
            <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Light Overlay to make text pop when revealed */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
        </div>

        {/* 2. THE DARK (The "Curtain") - Slides away on Hover */}
        <motion.div 
            className="absolute inset-0 z-10 bg-[var(--bg-surface)] flex flex-col justify-between p-8"
            variants={{
                initial: { y: "0%" },
                hover: { y: "-100%" } // Slides UP to reveal the image
            }}
            transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }} // Cubic bezier for "heavy" feel
        >
            {/* Top: Classification ID */}
            <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-[var(--light-blue)] border border-[var(--light-blue)]/30 px-2 py-1 rounded">
                    SECURE_FILE_{project.id}
                </span>
                <ArrowUpRight className="text-gray-600 w-6 h-6" />
            </div>

            {/* Center: "Encrypted" Decoration */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                 <div className="w-32 h-32 border border-dashed border-white rounded-full animate-spin-slow" />
            </div>

            {/* Bottom: Technical Data */}
            <div>
                <h3 className="text-2xl font-bold text-gray-400 group-hover:text-white transition-colors">
                    {project.category}
                </h3>
                <p className="font-mono text-xs text-gray-600 mt-2">
                    COORDINATES: {project.coordinates}
                </p>
            </div>
        </motion.div>

        {/* 3. THE REVEAL CONTENT (Visible only when Dark Curtain is gone) */}
        {/* This sits ON TOP of the image but BELOW the curtain initially. 
            When curtain slides up, this remains visible at bottom. */}
        <motion.div 
            className="absolute bottom-0 left-0 right-0 z-20 p-8 bg-gradient-to-t from-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100"
        >
            <div className="flex items-center gap-2 text-[var(--light-gold)] mb-1">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-bold tracking-widest">DESTINATION FOUND</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
            <p className="text-sm text-gray-200 line-clamp-2">{project.description}</p>
        </motion.div>
    </motion.div>
  );
}