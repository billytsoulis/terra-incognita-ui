// File Path: terra-incognita/app/projects/[id]/page.tsx
'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Globe, Calendar } from 'lucide-react';
import { useParams } from 'next/navigation'; // UNCOMMENT LOCALLY
import Link from 'next/link'; // UNCOMMENT LOCALLY
import Image from 'next/image'; // UNCOMMENT LOCALLY

// Mock Data (In a real app, you'd fetch this based on the ID)
const projectData = {
  title: "THE OASIS",
  client: "Aegean Luxury",
  role: "Lead Engineer",
  year: "2025",
  description: "A digital sanctuary. We were tasked with creating a booking platform that felt like a vacation before the trip even started. The result is a WebGL-powered exploration of the resort.",
  stack: ["Next.js 15", "React Three Fiber", "Tailwind CSS", "Prisma"],
  image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1200&auto=format&fit=crop"
};

export default function ProjectPage() {
  const params = useParams();
  // In real app: const project = getProject(params.id);

  return (
    <main className="min-h-screen bg-[var(--bg-void)] text-[var(--text-primary)] selection:bg-[var(--light-gold)] selection:text-black">
      
      {/* 1. Sticky Header / Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference">
        <Link href="/" className="group flex items-center gap-2 text-sm font-mono tracking-widest hover:text-[var(--light-blue)] transition-colors">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            RETURN_TO_BASE
        </Link>
        <div className="font-mono text-xs opacity-50">
            LOG_ID: {params.id}
        </div>
      </nav>

      {/* 2. The Hero Image (The Evidence) */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[70vh] w-full overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[var(--bg-void)] z-10" />
        
        <Image 
          src={projectData.image} 
          alt={projectData.title}
          fill                     // Tells Next.js to fill the parent container (relative h-[70vh])
          className="object-cover" // Ensures the image crops correctly (like background-size: cover)
          priority                 // Preloads the image since it's above the fold (Critical for LCP)
        />
        {/* LOCAL: Use <Image> here for optimization */}
        {/* <img 
            src={projectData.image} 
            alt={projectData.title}
            className="w-full h-full object-cover"
        /> */}
        
        <div className="absolute bottom-0 left-0 p-6 md:p-20 z-20">
            <motion.h1 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-6xl md:text-9xl font-bold tracking-tighter text-white"
            >
                {projectData.title}
            </motion.h1>
        </div>
      </motion.section>

      {/* 3. The Mission Report (Content) */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-20">
        
        {/* Left Column: Metadata */}
        <div className="space-y-8 font-mono text-sm text-gray-400">
            <div className="border-t border-white/10 pt-4">
                <span className="block text-xs tracking-widest text-gray-600 mb-1">CLIENT</span>
                <span className="text-white flex items-center gap-2"><Globe className="w-3 h-3"/> {projectData.client}</span>
            </div>
            <div className="border-t border-white/10 pt-4">
                <span className="block text-xs tracking-widest text-gray-600 mb-1">ROLE</span>
                <span className="text-white flex items-center gap-2"><Cpu className="w-3 h-3"/> {projectData.role}</span>
            </div>
            <div className="border-t border-white/10 pt-4">
                <span className="block text-xs tracking-widest text-gray-600 mb-1">TIMELINE</span>
                <span className="text-white flex items-center gap-2"><Calendar className="w-3 h-3"/> {projectData.year}</span>
            </div>
        </div>

        {/* Right Column: Narrative */}
        <div className="md:col-span-2 space-y-12">
            <h2 className="text-2xl md:text-4xl font-light leading-relaxed">
                {projectData.description}
            </h2>

            {/* The Stack (Equipment List) */}
            <div>
                <h3 className="font-mono text-xs tracking-widest text-gray-500 mb-6">MISSION_EQUIPMENT // STACK</h3>
                <div className="flex flex-wrap gap-3">
                    {projectData.stack.map((tech) => (
                        <span key={tech} className="px-4 py-2 border border-white/10 rounded-full text-sm hover:border-[var(--light-gold)] hover:text-[var(--light-gold)] transition-colors cursor-default">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
      </section>

    </main>
  );
}