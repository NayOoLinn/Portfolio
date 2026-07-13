import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../ThemeContext';
import { 
  SimulatorType 
} from '../types';
import HLBConnectSimulator from './simulators/HLBConnectSimulator';
import GetGoSimulator from './simulators/GetGoSimulator';
import WhiteMerakSimulator from './simulators/WhiteMerakSimulator';
import BomBomFunSimulator from './simulators/BomBomFunSimulator';
import { 
  Smartphone, Wifi, Battery, Home, ArrowRight, ShieldCheck, 
  Sparkles, Code, Play, RefreshCw, Zap
} from 'lucide-react';

interface PhoneSimulatorProps {
  activeSimulator: SimulatorType;
  setActiveSimulator: (type: SimulatorType) => void;
}

export default function PhoneSimulator({ activeSimulator, setActiveSimulator }: PhoneSimulatorProps) {
  const { activeTheme } = useTheme();
  const [booting, setBooting] = useState<boolean>(false);
  const [bootProgress, setBootProgress] = useState<number>(0);
  const [lastSelected, setLastSelected] = useState<SimulatorType>('launcher');

  // Trigger boot sequence when changing simulators
  const triggerBoot = (target: SimulatorType) => {
    if (target === activeSimulator) return;
    setBooting(true);
    setBootProgress(0);
    
    const interval = setInterval(() => {
      setBootProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setBooting(false);
          setActiveSimulator(target);
          return 100;
        }
        return prev + 15;
      });
    }, 100);
  };

  const getAppName = (type: SimulatorType) => {
    switch (type) {
      case 'hlb': return 'HLB Connect';
      case 'getgo': return 'GetGo Carsharing';
      case 'merak': return 'White Merak Comics';
      case 'bombom': return 'BomBom Fun';
      default: return 'iOS System';
    }
  };

  const renderActiveApp = () => {
    switch (activeSimulator) {
      case 'hlb':
        return <HLBConnectSimulator />;
      case 'getgo':
        return <GetGoSimulator />;
      case 'merak':
        return <WhiteMerakSimulator />;
      case 'bombom':
        return <BomBomFunSimulator />;
      default:
        return renderLauncher();
    }
  };

  // The custom phone spring launcher / system dashboard
  const renderLauncher = () => {
    return (
      <div className={`w-full h-full ${activeTheme.phoneBg} ${activeTheme.text} ${activeTheme.fontBody} flex flex-col justify-between p-4 overflow-y-auto scrollbar-none transition-colors duration-300`}>
        
        {/* Launcher Header */}
        <div className="space-y-1.5 text-center py-4">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className={`w-12 h-12 ${activeTheme.avatarBadge} ${activeTheme.avatarBadgeText} ${activeTheme.rounded} mx-auto flex items-center justify-center ${activeTheme.fontTitle} font-extrabold text-sm border ${activeTheme.cardBorder} shadow-sm`}
          >
            NOL
          </motion.div>
          <h2 className={`text-xs font-bold tracking-widest ${activeTheme.text} uppercase mt-3 font-mono`}>NOL Simulator OS</h2>
          <p className={`text-[9px] ${activeTheme.textMutedMore} font-medium`}>Click an app icon to boot a demo</p>
        </div>

        {/* Dynamic App Grid */}
        <div className="grid grid-cols-2 gap-3 flex-1 content-center">
          
          <button 
            onClick={() => triggerBoot('hlb')}
            className={`p-3 ${activeTheme.phoneAppCardBg} ${activeTheme.rounded} border ${activeTheme.cardBorder} flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${activeTheme.shadow}`}
          >
            <div className={`w-11 h-11 ${activeTheme.avatarBadge} ${activeTheme.avatarBadgeText} ${activeTheme.rounded} flex items-center justify-center ${activeTheme.fontTitle} font-extrabold text-xs shadow-sm`}>
              HLB
            </div>
            <div>
              <span className={`text-[10px] font-bold block ${activeTheme.text}`}>HLB Connect</span>
              <span className={`text-[8px] ${activeTheme.textMutedMore} font-semibold uppercase font-mono`}>Finance</span>
            </div>
          </button>

          <button 
            onClick={() => triggerBoot('getgo')}
            className={`p-3 ${activeTheme.phoneAppCardBg} ${activeTheme.rounded} border ${activeTheme.cardBorder} flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${activeTheme.shadow}`}
          >
            <div className={`w-11 h-11 ${activeTheme.avatarBadge} ${activeTheme.avatarBadgeText} ${activeTheme.rounded} flex items-center justify-center ${activeTheme.fontTitle} font-extrabold text-xs shadow-sm`}>
              GetGo
            </div>
            <div>
              <span className={`text-[10px] font-bold block ${activeTheme.text}`}>GetGo Car</span>
              <span className={`text-[8px] ${activeTheme.textMutedMore} font-semibold uppercase font-mono`}>Sharing</span>
            </div>
          </button>

          <button 
            onClick={() => triggerBoot('merak')}
            className={`p-3 ${activeTheme.phoneAppCardBg} ${activeTheme.rounded} border ${activeTheme.cardBorder} flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${activeTheme.shadow}`}
          >
            <div className={`w-11 h-11 ${activeTheme.avatarBadge} ${activeTheme.avatarBadgeText} ${activeTheme.rounded} flex items-center justify-center ${activeTheme.fontTitle} font-extrabold text-xs shadow-sm`}>
              Merak
            </div>
            <div>
              <span className={`text-[10px] font-bold block ${activeTheme.text}`}>White Merak</span>
              <span className={`text-[8px] ${activeTheme.textMutedMore} font-semibold uppercase font-mono`}>Manga</span>
            </div>
          </button>

          <button 
            onClick={() => triggerBoot('bombom')}
            className={`p-3 ${activeTheme.phoneAppCardBg} ${activeTheme.rounded} border ${activeTheme.cardBorder} flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${activeTheme.shadow}`}
          >
            <div className={`w-11 h-11 ${activeTheme.avatarBadge} ${activeTheme.avatarBadgeText} ${activeTheme.rounded} flex items-center justify-center text-sm shadow-sm`}>
              🦁
            </div>
            <div>
              <span className={`text-[10px] font-bold block ${activeTheme.text}`}>BomBom Fun</span>
              <span className={`text-[8px] ${activeTheme.textMutedMore} font-semibold uppercase font-mono`}>Phonics</span>
            </div>
          </button>

        </div>

        {/* Simulated System Quick Info */}
        <div className={`p-2.5 text-[8px] ${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.textMuted} leading-relaxed text-center font-mono ${activeTheme.shadow}`}>
          <Zap size={10} className={`inline mr-1 ${activeTheme.text}`} />
          <span>Device sandbox utilizing React state & local AudioContext synthesis APIs.</span>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col items-center">
      
      {/* Visual device instructions */}
      <div className="mb-4 text-center w-full max-w-[320px]">
        <span className={`text-[9px] uppercase font-bold ${activeTheme.text} tracking-widest ${activeTheme.cardBg} border ${activeTheme.cardBorder} px-3 py-1 ${activeTheme.rounded} inline-flex items-center gap-1.5 ${activeTheme.shadow} font-mono transition-all duration-300`}>
          <Smartphone size={12} />
          <span>Tactile Device Simulator</span>
        </span>

        {/* Quick App Sample Switcher */}
        <div className={`mt-3 p-1.5 ${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} flex flex-wrap gap-1 justify-center transition-all duration-300`}>
          {[
            { id: 'launcher', label: '🏠 System' },
            { id: 'hlb', label: '💳 HLB' },
            { id: 'getgo', label: '🚗 GetGo' },
            { id: 'merak', label: '📖 Merak' },
            { id: 'bombom', label: '🦁 BomBom' }
          ].map((app) => {
            const isSelected = activeSimulator === app.id;
            return (
              <button
                key={app.id}
                onClick={() => triggerBoot(app.id as SimulatorType)}
                className={`px-2 py-1 text-[9px] font-mono tracking-wide ${activeTheme.rounded === 'rounded-none' ? 'rounded-none' : 'rounded-md'} cursor-pointer transition-all duration-200 border ${
                  isSelected 
                    ? (activeTheme.id === 'cosmic' ? 'bg-teal-500 text-black font-extrabold border-teal-500' : 'bg-[#2A3E36] text-[#EDEFEF] font-bold border-[#2A3E36]')
                    : `opacity-65 hover:opacity-100 ${activeTheme.text} border-transparent hover:${activeTheme.cardBorder}`
                }`}
              >
                {app.label}
              </button>
            );
          })}
        </div>

        <p className={`text-[10px] ${activeTheme.textMuted} mt-2.5 font-medium`}>
          {activeSimulator === 'launcher' 
            ? "Interact directly or select an app above to boot" 
            : `Active App: ${getAppName(activeSimulator)}`}
        </p>
      </div>

      {/* Actual Physical Device Chassis Wrapper */}
      <div className={`relative w-[300px] h-[610px] bg-zinc-950 rounded-[45px] p-2.5 border-4 border-zinc-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] flex flex-col`}>
        
        {/* Glossy bezel ring */}
        <div className="absolute inset-0.5 rounded-[42px] border-2 border-zinc-700/30 pointer-events-none z-50" />

        {/* Dynamic Notch / Island */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5.5 bg-zinc-900 rounded-full z-50 flex items-center justify-center px-3.5 gap-1.5 shadow-inner">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-950 border border-zinc-850 flex items-center justify-center shrink-0">
            <div className="w-1 h-1 rounded-full bg-blue-950" />
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-zinc-950 shrink-0" />
          
          <AnimatePresence>
            {!booting && activeSimulator !== 'launcher' && (
              <motion.div 
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="text-[8px] text-zinc-300 font-mono font-bold truncate leading-none uppercase tracking-wider"
              >
                {getAppName(activeSimulator)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dynamic Phone screen body */}
        <div className={`flex-1 rounded-[36px] overflow-hidden ${activeTheme.phoneBg} flex flex-col relative z-20 border border-zinc-950 transition-colors duration-300`}>
          
          {/* iOS-like status bar (Top of screen) */}
          <div className={`${activeTheme.phoneBg} ${activeTheme.phoneStatusBarText} px-5 pt-2 pb-1.5 flex justify-between items-center text-[9px] font-bold font-mono tracking-tight z-40 relative transition-all`}>
            <span>9:41 AM</span>
            <div className="flex items-center gap-1.5">
              <Wifi size={10} className="text-current" />
              <Battery size={12} className="text-current" />
            </div>
          </div>

          {/* SCREEN COMPONENT ROUTER */}
          <div className={`flex-1 relative z-10 overflow-hidden ${activeTheme.phoneBg} transition-colors duration-300`}>
            <AnimatePresence mode="wait">
              {booting ? (
                /* SIMULATED DEVICE BOOT SCREEN */
                <motion.div 
                  key="boot-screen"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`absolute inset-0 ${activeTheme.phoneBg} flex flex-col items-center justify-center text-center p-6 space-y-4 z-40`}
                >
                  <div className={`w-8 h-8 border-2 ${activeTheme.id === 'cosmic' ? 'border-teal-500' : activeTheme.id === 'brutalist' ? 'border-[#FF4500]' : activeTheme.id === 'nordic' ? 'border-[#2A3E36]' : 'border-[#1A1A1A]'} border-t-transparent rounded-full animate-spin`} />
                  <div className="space-y-1">
                    <p className={`text-[8px] ${activeTheme.textMutedMore} uppercase tracking-widest font-bold font-mono`}>Booting Interface</p>
                    <p className={`text-xs font-bold ${activeTheme.text}`}>{getAppName(activeSimulator)}</p>
                  </div>
                  
                  {/* Progress track */}
                  <div className={`w-32 h-1 ${activeTheme.phoneProgressTrack} ${activeTheme.rounded} overflow-hidden`}>
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${bootProgress}%` }}
                      className={`h-full ${activeTheme.phoneProgressBar}`}
                    />
                  </div>
                </motion.div>
              ) : (
                /* RENDER ACTIVE SIMULATION */
                <motion.div
                  key={activeSimulator}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  {renderActiveApp()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* iOS Bottom Swipe Bar / Home Indicator */}
          <div className={`${activeTheme.phoneBg} border-t ${activeTheme.cardBorder} pt-1 pb-2 flex justify-center z-40 relative transition-all duration-300`}>
            <button 
              onClick={() => {
                if (activeSimulator === 'launcher') return;
                triggerBoot('launcher');
              }}
              title="Return to System Launcher"
              className={`w-24 h-1 rounded-none ${activeTheme.phoneSwipeBar} transition-colors cursor-pointer`}
            />
          </div>
        </div>

        {/* Backside chassis reflection or shadow decor */}
        <div className="absolute inset-x-0 bottom-1 h-12 bg-gradient-to-t from-white/5 to-transparent rounded-[45px] pointer-events-none z-10" />
      </div>

      {/* Tactile manual reboot trigger */}
      <button 
        onClick={() => { triggerBoot('launcher'); }}
        className={`mt-4 text-[9px] font-bold ${activeTheme.textMuted} hover:text-current flex items-center gap-1.5 ${activeTheme.cardBg} border ${activeTheme.cardBorder} px-3 py-1.5 ${activeTheme.rounded} transition-all cursor-pointer uppercase tracking-wider font-mono ${activeTheme.shadow}`}
      >
        <RefreshCw size={10} />
        <span>REBOOT SIMULATOR OS</span>
      </button>

    </div>
  );
}
