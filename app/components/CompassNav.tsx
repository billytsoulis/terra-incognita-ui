// File Path: terra-incognita/app/components/CompassNav.tsx
'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Home, Map, Send, Disc } from 'lucide-react'; // Ensure you have lucide-react installed

const navItems = [
  { id: 'base', icon: Home, label: 'BASE' },
  { id: 'atlas', icon: Map, label: 'ATLAS' },
  { id: 'signal', icon: Send, label: 'SIGNAL' },
];

export default function CompassNav() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center pointer-events-none">
      {/* Container - Pointer events auto ensures only the nav itself is clickable, not the empty space */}
      <div className="pointer-events-auto">
        <motion.nav
          className="flex items-center gap-2 px-4 py-3 bg-[var(--bg-surface)]/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl shadow-purple-900/20"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2, duration: 1, type: "spring" }} // Delays until after Hero animation
        >
          {navItems.map((item) => (
            <NavItem 
              key={item.id} 
              item={item} 
              isHovered={hovered === item.id} 
              setHovered={setHovered} 
            />
          ))}

          {/* The "Record" Indicator (Decorative) */}
          <div className="w-px h-6 bg-white/20 mx-2" />
          <div className="flex items-center gap-2 px-2">
             <Disc className={`w-4 h-4 ${hovered ? 'text-green-400 animate-spin' : 'text-red-500'}`} />
             <span className="text-[10px] font-mono text-gray-500 tracking-widest hidden md:block">
                REC_00:24
             </span>
          </div>
        </motion.nav>
      </div>
    </div>
  );
}

// Sub-component for individual items to keep code clean
function NavItem({ item, isHovered, setHovered }: { item: any, isHovered: boolean, setHovered: (id: string | null) => void }) {
  const Icon = item.icon;

  return (
    <motion.button
      onMouseEnter={() => setHovered(item.id)}
      onMouseLeave={() => setHovered(null)}
      className="relative flex items-center justify-center w-12 h-12 rounded-full transition-colors hover:bg-white/5 group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
        {/* The Icon */}
        <Icon 
            strokeWidth={1.5} 
            className={`w-5 h-5 transition-colors duration-300 ${isHovered ? 'text-white' : 'text-gray-400'}`} 
        />

        {/* The Label (Tooltip) - Only appears on hover */}
        {isHovered && (
            <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: -40 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute text-[10px] font-bold tracking-widest text-[var(--light-blue)] bg-black/90 px-2 py-1 rounded border border-white/10 whitespace-nowrap"
            >
                {item.label}
            </motion.span>
        )}

        {/* The "Active" Dot indicator underneath */}
        {isHovered && (
            <motion.div 
                layoutId="nav-dot"
                className="absolute bottom-2 w-1 h-1 bg-[var(--light-blue)] rounded-full"
            />
        )}
    </motion.button>
  );
}