import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { EditorialChapters } from './components/EditorialChapters';
import { InteractiveWorkbench } from './components/InteractiveWorkbench';
import { SpecTable } from './components/SpecTable';
import { FaqAndCta } from './components/FaqAndCta';
import { AccessModal } from './components/AccessModal';

export default function App() {
  const [accessOpen, setAccessOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
        <Navbar onOpenAccess={() => setAccessOpen(true)} />

        <main>
          <HeroShowcase onOpenAccess={() => setAccessOpen(true)} />
          <EditorialChapters />
          <InteractiveWorkbench />
          <SpecTable />
          <FaqAndCta onOpenAccess={() => setAccessOpen(true)} />
        </main>

        <AccessModal isOpen={accessOpen} onClose={() => setAccessOpen(false)} />
      </div>
    </MotionConfig>
  );
}
