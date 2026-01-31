// File Path: terra-incognita/app/page.tsx
import Hero from './components/Hero';
import DestinationGrid from './components/DestinationGrid';
import CompassNav from './components/CompassNav';
import MissionBrief from './components/MissionBrief';

export default function Home() {
  return (
    <main className="bg-[var(--bg-void)] min-h-screen relative selection:bg-[var(--light-blue)] selection:text-black">
      
      {/* 1. The Navigation (Fixed overlay) */}
      <CompassNav />

      {/* 2. The Entrance (Cinematic Video/Image) */}
      <Hero />

      {/* 3. The Narrative (Text Reveal) */}
      {/* Added a subtle gradient to blend the Hero bottom into the text section */}
      <div className="relative z-20 bg-[var(--bg-void)]">
        <MissionBrief />
      </div>

      {/* 4. The Content (3D Cards) */}
      <DestinationGrid />

      {/* 5. The Footer / Signal */}
      {/* <footer className="py-20 text-center text-gray-600 font-mono text-xs bg-[var(--bg-surface)] border-t border-white/5">
        <p>END OF TRANSMISSION // 2026</p>
      </footer> */}

    </main>
  );
}