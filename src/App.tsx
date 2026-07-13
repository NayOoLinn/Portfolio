import React, { useState } from 'react';
import { SimulatorType } from './types';
import PhoneSimulator from './components/PhoneSimulator';
import CVSection from './components/CVSection';
import ContactSection from './components/ContactSection';
import { ThemeProvider, useTheme, themes, ThemeId } from './ThemeContext';
import { 
  Smartphone, Briefcase, Award, GraduationCap, 
  ChevronRight, ArrowUp, Send, Code, Sparkles, Menu, X, Palette
} from 'lucide-react';

function MainApp() {
  const { activeTheme, setTheme } = useTheme();
  const [activeSimulator, setActiveSimulator] = useState<SimulatorType>('launcher');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll to element helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBootFromCV = (type: SimulatorType) => {
    setActiveSimulator(type);
    
    // On mobile devices, scroll the phone simulator into view automatically
    const simulatorElement = document.getElementById('phone-simulator-container');
    if (simulatorElement && window.innerWidth < 1024) {
      simulatorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className={`min-h-screen ${activeTheme.bg} ${activeTheme.text} ${activeTheme.fontBody} transition-colors duration-300 selection:bg-current/10 selection:text-current`}>
      
      {/* PROFESSIONAL FLOATING HEADER */}
      <header className={`sticky top-0 backdrop-blur-md z-50 transition-all duration-300 ${activeTheme.headerBg} ${activeTheme.headerBorder}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 ${activeTheme.rounded} ${activeTheme.id === 'cosmic' ? 'bg-teal-500 text-black' : 'bg-[#2A3E36] text-[#EDEFEF]'} flex items-center justify-center font-serif italic font-extrabold text-sm shadow-sm`}>
              N
            </div>
            <div>
              <span className={`font-serif font-extrabold tracking-tight ${activeTheme.text} block leading-none text-lg`}>Nay Oo Linn.</span>
              <span className={`text-[9px] font-mono font-bold tracking-widest ${activeTheme.textMuted} uppercase mt-0.5 block`}>Mobile Engineer</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className={`hidden lg:flex items-center gap-6 text-[10px] uppercase tracking-widest font-bold ${activeTheme.textMuted}`}>
            <button onClick={() => scrollToSection('about')} className="hover:text-current transition-colors cursor-pointer border-b border-transparent hover:border-current pb-0.5">About</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-current transition-colors cursor-pointer border-b border-transparent hover:border-current pb-0.5">Skills</button>
            <button onClick={() => scrollToSection('experience')} className="hover:text-current transition-colors cursor-pointer border-b border-transparent hover:border-current pb-0.5">Experience</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-current transition-colors cursor-pointer border-b border-transparent hover:border-current pb-0.5">Projects</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-current transition-colors cursor-pointer border-b border-transparent hover:border-current pb-0.5">Contact</button>
          </nav>

          {/* HIGH-END LIGHT & DARK SWITCHER BAR */}
          <div className="flex items-center gap-1 bg-current/5 border border-current/10 p-1 rounded-full">
            <button
              onClick={() => setTheme('nordic')}
              className={`px-3 py-1 text-[10px] font-mono tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 rounded-full ${activeTheme.id === 'nordic' ? 'bg-[#2A3E36] text-white font-bold' : 'opacity-60 hover:opacity-100 text-current'}`}
              title="Light Mode: Nordic Sage"
            >
              <span>🌲</span>
              <span className="font-bold text-[8px] uppercase tracking-widest">Light</span>
            </button>
            <button
              onClick={() => setTheme('cosmic')}
              className={`px-3 py-1 text-[10px] font-mono tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 rounded-full ${activeTheme.id === 'cosmic' ? 'bg-teal-500 text-black font-extrabold' : 'opacity-60 hover:opacity-100 text-current'}`}
              title="Dark Mode: Cosmic Obsidian"
            >
              <span>🌌</span>
              <span className="font-bold text-[8px] uppercase tracking-widest">Dark</span>
            </button>
          </div>

          {/* Desktop Right Status Badge */}
          <div className="hidden xl:flex items-center gap-2">
            <span className={`w-1.5 h-1.5 ${activeTheme.rounded === 'rounded-none' ? 'rounded-none' : 'rounded-full'} ${activeTheme.dot} animate-pulse`} />
            <span className={`text-[10px] font-mono font-bold tracking-wider ${activeTheme.text} uppercase`}>Available</span>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-1.5 ${activeTheme.rounded} border ${activeTheme.cardBorder} ${activeTheme.text} hover:bg-current/5 transition-colors`}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className={`lg:hidden ${activeTheme.bg} border-b ${activeTheme.cardBorder} px-4 py-4 space-y-3.5 flex flex-col text-[10px] uppercase tracking-widest font-bold ${activeTheme.textMuted} animate-fadeIn`}>
            <button onClick={() => scrollToSection('about')} className="text-left py-1 hover:text-current cursor-pointer">About</button>
            <button onClick={() => scrollToSection('skills')} className="text-left py-1 hover:text-current cursor-pointer">Skills</button>
            <button onClick={() => scrollToSection('experience')} className="text-left py-1 hover:text-current cursor-pointer">Experience</button>
            <button onClick={() => scrollToSection('projects')} className="text-left py-1 hover:text-current cursor-pointer">Projects</button>
            <button onClick={() => scrollToSection('contact')} className="text-left py-1 hover:text-current cursor-pointer">Contact</button>
            <div className={`pt-2 border-t ${activeTheme.cardBorder} flex items-center gap-1.5 text-[10px] font-mono ${activeTheme.text} uppercase`}>
              <span className={`w-1.5 h-1.5 ${activeTheme.rounded === 'rounded-none' ? 'rounded-none' : 'rounded-full'} ${activeTheme.dot} animate-pulse`} />
              <span>Available for Hire</span>
            </div>
          </div>
        )}
      </header>

      {/* MAIN LAYOUT SPLITS-PANEL */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: SCROLLABLE PORTFOLIO / RESUME */}
          <div className="lg:col-span-7 space-y-12">
            <CVSection 
              activeSimulator={activeSimulator}
              setActiveSimulator={setActiveSimulator}
              onBootSimulator={handleBootFromCV}
            />
            
            <ContactSection />
          </div>

          {/* RIGHT COLUMN: STICKY tactile SIMULATOR PHONE WRAPPER */}
          <div 
            id="phone-simulator-container"
            className={`lg:col-span-5 lg:sticky lg:top-24 ${activeTheme.phoneContainerBg} flex justify-center py-8 px-6 border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} transition-all duration-300`}
          >
            <PhoneSimulator 
              activeSimulator={activeSimulator}
              setActiveSimulator={setActiveSimulator}
            />
          </div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className={`border-t ${activeTheme.cardBorder} mt-20 ${activeTheme.bg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <p className={`text-xs font-bold ${activeTheme.textMuted}`}>© 2026 Nay Oo Linn. All Rights Reserved.</p>
            <p className={`text-[10px] ${activeTheme.textMutedMore} font-medium`}>Developed with React 19, Tailwind CSS v4, and Lucide Vectors.</p>
          </div>
          <div className={`text-[10px] ${activeTheme.textMutedMore} font-mono flex items-center gap-1 justify-center sm:justify-start`}>
            <Code size={12} className={activeTheme.text} />
            <span>Curated with rigorous mobile engineering craftsmanship</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}

