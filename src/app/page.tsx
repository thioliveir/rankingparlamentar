'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '@/components/Navbar';
import { SummaryHighlights } from '@/components/SummaryHighlights';
import { ParliamentaryRanking } from '@/components/ParliamentaryRanking';
import { TransparencyPortal } from '@/components/TransparencyPortal';
import { DeputyProfile } from '@/components/DeputyProfile';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [activeSection, setActiveSection] = React.useState('ranking');
  const [sphere, setSphere] = React.useState<'state' | 'federal'>('state');

  const renderSection = () => {
    switch (activeSection) {
      case 'ranking': return <ParliamentaryRanking sphere={sphere} />;
      case 'transparency': return <TransparencyPortal sphere={sphere} />;
      case 'deputy': return <DeputyProfile sphere={sphere} />;
      default: return <ParliamentaryRanking sphere={sphere} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 selection:text-indigo-200 font-sans antialiased overflow-x-hidden bg-mesh">
      <Navbar 
        activeSection={activeSection} 
        onNavigate={setActiveSection} 
        sphere={sphere}
        onSphereChange={setSphere}
      />

      <main className="relative z-10 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Dynamic Summary Section only on Ranking page */}
        {activeSection === 'ranking' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SummaryHighlights sphere={sphere} />
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      
      {/* Global Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
}
