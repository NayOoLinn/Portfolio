import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, Mic, Star, Sparkles, Smile, RotateCcw, 
  HelpCircle, ArrowLeft, ArrowRight, Award, Trophy, Play
} from 'lucide-react';

interface Animal {
  emoji: string;
  name: string;
  color: string;
  soundText: string;
  frequency: number; // for synthetic Web Audio sound effect
}

const ANIMALS: Animal[] = [
  { emoji: '🦁', name: "Lion", color: "bg-amber-100 border-amber-300 text-amber-800", soundText: "Roooaaar!", frequency: 80 },
  { emoji: '🐘', name: "Elephant", color: "bg-sky-100 border-sky-300 text-sky-800", soundText: "Pruuuu!", frequency: 120 },
  { emoji: '🐒', name: "Monkey", color: "bg-orange-100 border-orange-300 text-orange-800", soundText: "Oooh oooh aaah aaah!", frequency: 350 },
  { emoji: '🐸', name: "Frog", color: "bg-emerald-100 border-emerald-300 text-emerald-800", soundText: "Ribbit! Ribbit!", frequency: 180 },
  { emoji: '🦉', name: "Owl", color: "bg-indigo-100 border-indigo-300 text-indigo-800", soundText: "Hoot! Hoot!", frequency: 220 },
  { emoji: '🐦', name: "Bird", color: "bg-pink-100 border-pink-300 text-pink-800", soundText: "Tweet! Chirp!", frequency: 800 }
];

export default function BomBomFunSimulator() {
  const [activeSection, setActiveSection] = useState<'launcher' | 'learn' | 'game' | 'letters'>('launcher');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [stars, setStars] = useState<number>(0);
  
  // Game states
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizCorrect, setQuizCorrect] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [voiceInputSimulated, setVoiceInputSimulated] = useState('');

  // Letter states
  const [activeLetter, setActiveLetter] = useState('A');
  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  // Sound Synth using Web Audio API to satisfy kid sound effects without external assets
  const playSyntheticSound = (freq: number, duration = 0.4) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = freq > 400 ? 'sine' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      // Pitch modulation for animal sounds
      if (freq < 150) {
        // Lion roar pitch drop
        osc.frequency.exponentialRampToValueAtTime(freq - 30, ctx.currentTime + duration);
      } else if (freq === 350) {
        // Monkey chattering
        osc.frequency.setValueAtTime(350, ctx.currentTime);
        osc.frequency.setValueAtTime(500, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(350, ctx.currentTime + 0.2);
      }

      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context not supported or allowed by policy");
    }
  };

  // Text To Speech helper
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 1.4; // child-friendly high pitch
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAnimalTap = (animal: Animal) => {
    setSelectedAnimal(animal);
    playSyntheticSound(animal.frequency, 0.5);
    speakText(animal.name + "! " + animal.soundText);
  };

  // Simulate Kid Pronunciation check (Speech Recognition)
  const triggerVoiceQuizCheck = () => {
    if (micActive) return;
    setMicActive(true);
    setVoiceInputSimulated('Listening...');
    speakText("Now, say: " + ANIMALS[currentQuizIndex].name);

    setTimeout(() => {
      setMicActive(false);
      const targetName = ANIMALS[currentQuizIndex].name;
      setVoiceInputSimulated(`"${targetName}!"`);
      setQuizAnswered(true);
      setQuizCorrect(true);
      setStars(prev => prev + 1);
      playSyntheticSound(600, 0.3); // success ding
      speakText("Fantastic! You pronounced " + targetName + " perfectly! One gold star for you!");
    }, 2500);
  };

  const handleNextQuiz = () => {
    setQuizAnswered(false);
    setVoiceInputSimulated('');
    setCurrentQuizIndex((currentQuizIndex + 1) % ANIMALS.length);
  };

  const handleLetterTap = (letter: string) => {
    setActiveLetter(letter);
    speakText(letter);
    playSyntheticSound(440 + letter.charCodeAt(0) * 4, 0.2);
  };

  return (
    <div className="w-full h-full bg-gradient-to-b from-yellow-100 via-pink-100 to-purple-100 text-zinc-800 font-sans flex flex-col relative overflow-hidden select-none">
      
      {/* Star Rewards Header */}
      <div className="bg-white/80 backdrop-blur-sm px-4 py-3 border-b border-purple-200 flex items-center justify-between z-10 shadow-sm">
        <div className="flex items-center gap-1">
          <Smile className="text-pink-500 fill-pink-100" size={20} />
          <span className="font-display font-extrabold text-sm text-purple-700">BomBom Fun! 👶</span>
        </div>
        
        {/* Active Kid Star Tracker */}
        <div className="flex items-center gap-1 bg-amber-400 text-amber-950 font-black text-xs px-2.5 py-1 rounded-full shadow-inner animate-bounce">
          <Star size={14} className="fill-amber-950" />
          <span>{stars} STARS</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col">
        
        {/* SECTION 1: LAUNCHER/MENU */}
        {activeSection === 'launcher' && (
          <div className="flex-1 flex flex-col justify-between py-2 space-y-4">
            <div className="text-center space-y-1">
              <h2 className="text-lg font-black text-purple-800 font-display tracking-tight">Hi Little Explorer! 👋</h2>
              <p className="text-[11px] text-purple-600 font-semibold">What would you like to learn today?</p>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <button 
                onClick={() => { setActiveSection('learn'); speakText("Let's learn animals!"); }}
                className="bg-gradient-to-r from-amber-400 to-amber-300 border-b-4 border-amber-500 p-3.5 rounded-2xl flex items-center gap-4 text-left shadow-md hover:translate-y-0.5 active:translate-y-1 transition-all cursor-pointer"
              >
                <span className="text-3xl">🦁</span>
                <div>
                  <h3 className="font-extrabold text-sm text-amber-950">Animal Sounds</h3>
                  <p className="text-[10px] text-amber-900 font-medium">Tap animals to hear voices!</p>
                </div>
              </button>

              <button 
                onClick={() => { setActiveSection('game'); speakText("Let's play speech game!"); }}
                className="bg-gradient-to-r from-pink-400 to-pink-300 border-b-4 border-pink-500 p-3.5 rounded-2xl flex items-center gap-4 text-left shadow-md hover:translate-y-0.5 active:translate-y-1 transition-all cursor-pointer"
              >
                <span className="text-3xl">🎤</span>
                <div>
                  <h3 className="font-extrabold text-sm text-pink-950">Speech Recognition</h3>
                  <p className="text-[10px] text-pink-900 font-medium">Pronounce animal names!</p>
                </div>
              </button>

              <button 
                onClick={() => { setActiveSection('letters'); speakText("Let's learn spelling!"); }}
                className="bg-gradient-to-r from-purple-400 to-purple-300 border-b-4 border-purple-500 p-3.5 rounded-2xl flex items-center gap-4 text-left shadow-md hover:translate-y-0.5 active:translate-y-1 transition-all cursor-pointer"
              >
                <span className="text-3xl">🔠</span>
                <div>
                  <h3 className="font-extrabold text-sm text-purple-950">Phonics & Letters</h3>
                  <p className="text-[10px] text-purple-900 font-medium">Interactive spelling board!</p>
                </div>
              </button>
            </div>

            {/* Note about SwiftUI */}
            <div className="bg-white/60 border border-purple-200 rounded-xl p-2.5 text-[9px] text-purple-700 leading-relaxed text-center font-medium">
              🌟 Independent personal project developed natively in Swift & SwiftUI by Nay Oo Linn. Currently live on the iOS App Store!
            </div>
          </div>
        )}

        {/* SECTION 2: LEARN ANIMALS */}
        {activeSection === 'learn' && (
          <div className="flex-1 flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setActiveSection('launcher')} 
                className="bg-white text-purple-700 border border-purple-300 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm"
              >
                ← Menu
              </button>
              <h3 className="text-xs font-black text-purple-800 uppercase tracking-wider">Tap to hear voices</h3>
            </div>

            {/* Animal Card Grid */}
            <div className="grid grid-cols-2 gap-3 flex-1 content-center">
              {ANIMALS.map((animal) => (
                <button
                  key={animal.name}
                  onClick={() => handleAnimalTap(animal)}
                  className={`border-b-4 p-3.5 rounded-2xl flex flex-col items-center justify-center text-center gap-1 shadow hover:scale-105 active:scale-95 transition-all cursor-pointer ${animal.color}`}
                >
                  <span className="text-4xl animate-bounce">{animal.emoji}</span>
                  <span className="font-extrabold text-xs tracking-tight">{animal.name}</span>
                  <span className="text-[9px] opacity-75 font-mono">{animal.soundText}</span>
                </button>
              ))}
            </div>

            {/* Populated modal detail if tapped */}
            <AnimatePresence>
              {selectedAnimal && (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="bg-white border-2 border-purple-300 rounded-2xl p-3.5 text-center shadow-lg relative"
                >
                  <button 
                    onClick={() => setSelectedAnimal(null)}
                    className="absolute right-2.5 top-2 text-zinc-400 hover:text-zinc-600 font-extrabold text-sm"
                  >
                    ✕
                  </button>
                  <div className="text-5xl mb-1.5">{selectedAnimal.emoji}</div>
                  <h4 className="font-black text-purple-800 text-sm">Amazing {selectedAnimal.name}!</h4>
                  <p className="text-xs text-zinc-500 italic mt-0.5">"{selectedAnimal.soundText}"</p>
                  
                  <div className="flex justify-center gap-2 mt-2.5">
                    <button 
                      onClick={() => {
                        playSyntheticSound(selectedAnimal.frequency, 0.6);
                        speakText(selectedAnimal.name);
                      }}
                      className="bg-pink-500 hover:bg-pink-400 text-white font-extrabold text-[10px] px-3 py-1.5 rounded-full flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 size={12} />
                      <span>Hear Voice</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* SECTION 3: SPEECH RECOGNITION GAME */}
        {activeSection === 'game' && (
          <div className="flex-1 flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setActiveSection('launcher')} 
                className="bg-white text-purple-700 border border-purple-300 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm"
              >
                ← Menu
              </button>
              <h3 className="text-xs font-black text-purple-800 uppercase tracking-wider">Pronunciation Quiz</h3>
            </div>

            {/* Quiz Board */}
            <div className="bg-white border border-purple-200 rounded-2xl p-5 text-center space-y-4 shadow-sm flex-1 flex flex-col justify-center">
              <div>
                <span className="text-[9px] bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full font-bold">
                  ANIMAL {currentQuizIndex + 1} OF {ANIMALS.length}
                </span>
                <p className="text-xs text-zinc-500 mt-1 font-semibold">Can you speak the name of this animal?</p>
              </div>

              <div className="text-7xl py-2 animate-pulse">
                {ANIMALS[currentQuizIndex].emoji}
              </div>

              <h4 className="text-base font-black text-purple-800 tracking-tight">
                {ANIMALS[currentQuizIndex].name}
              </h4>

              {/* MIC TRIGGERS */}
              <div className="space-y-3 pt-2">
                <button 
                  onClick={triggerVoiceQuizCheck}
                  disabled={micActive}
                  className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center transition-all shadow-md cursor-pointer ${micActive ? 'bg-red-500 text-white animate-ping' : 'bg-pink-500 hover:bg-pink-400 text-white hover:scale-105 active:scale-95'}`}
                >
                  <Mic size={28} />
                </button>

                {voiceInputSimulated && (
                  <p className="text-xs font-bold text-pink-600 italic">
                    You said: {voiceInputSimulated}
                  </p>
                )}

                {micActive && (
                  <p className="text-[10px] text-zinc-400 font-semibold animate-pulse">Speak into your device now...</p>
                )}
              </div>

              {/* SUCCESS POPUP */}
              <AnimatePresence>
                {quizAnswered && quizCorrect && (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl space-y-2 text-center"
                  >
                    <div className="flex justify-center gap-1 text-amber-500 text-sm">
                      <Star className="fill-current" size={14} />
                      <Star className="fill-current" size={14} />
                      <Star className="fill-current" size={14} />
                    </div>
                    <p className="text-xs font-extrabold text-emerald-800">Perfect Pronunciation! ⭐</p>
                    <button 
                      onClick={handleNextQuiz}
                      className="bg-emerald-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1 hover:bg-emerald-500 cursor-pointer"
                    >
                      <span>Next Quiz</span>
                      <ArrowRight size={10} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* SECTION 4: PHONICS & LETTERS */}
        {activeSection === 'letters' && (
          <div className="flex-1 flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setActiveSection('launcher')} 
                className="bg-white text-purple-700 border border-purple-300 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm"
              >
                ← Menu
              </button>
              <h3 className="text-xs font-black text-purple-800 uppercase tracking-wider">ABC Phonics Panel</h3>
            </div>

            {/* Letter Showcase board */}
            <div className="bg-white border border-purple-200 rounded-2xl p-4 text-center space-y-4 shadow-sm">
              <div className="text-6xl font-black font-display text-purple-700 animate-bounce">
                {activeLetter}
              </div>
              <p className="text-xs text-zinc-500 font-semibold">
                Tap on other bubbles to learn phonics!
              </p>

              {/* Letter Bubbles Grid */}
              <div className="grid grid-cols-4 gap-2.5 pt-2">
                {letters.map(letter => (
                  <button
                    key={letter}
                    onClick={() => handleLetterTap(letter)}
                    className={`w-11 h-11 rounded-full font-black text-sm flex items-center justify-center border shadow-sm transition-all cursor-pointer ${activeLetter === letter ? 'bg-purple-600 border-purple-500 text-white scale-110' : 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100'}`}
                  >
                    {letter}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Word game */}
            <div className="bg-purple-950/5 border border-purple-200 rounded-xl p-3 text-center space-y-2">
              <span className="text-[9px] uppercase font-bold text-purple-600 block">Word Association</span>
              <p className="text-xs font-extrabold text-purple-900">
                {activeLetter === 'A' && '🍎 Apple'}
                {activeLetter === 'B' && '🎈 Balloon'}
                {activeLetter === 'C' && '🐱 Cat'}
                {activeLetter === 'D' && '🐕 Dog'}
                {activeLetter === 'E' && '🥚 Egg'}
                {activeLetter === 'F' && '🐟 Fish'}
                {activeLetter === 'G' && '🍇 Grapes'}
                {activeLetter === 'H' && '🏠 House'}
              </p>
              <button 
                onClick={() => {
                  speakText(activeLetter === 'A' ? 'A is for Apple!' : `${activeLetter} associated word`);
                  setStars(prev => prev + 1);
                }}
                className="bg-purple-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-full shadow cursor-pointer hover:bg-purple-500"
              >
                Pronounce association
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
