import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, ChevronLeft, ChevronRight, Languages, Sparkles, 
  ThumbsUp, Share2, MessageSquare, Flame, Star, Volume2, Info
} from 'lucide-react';

interface ComicBook {
  id: string;
  title: string;
  genre: string;
  rating: number;
  likes: string;
  synopsis: { en: string; mm: string };
  panels: {
    id: number;
    illustrationText: string;
    caption: { en: string; mm: string };
    dialogue: { en: string; mm: string } | null;
    speaker?: string;
    xOffset: number; // For parallax effect
    yOffset: number;
  }[];
}

const COMICS: ComicBook[] = [
  {
    id: 'c1',
    title: "Captain Yangon",
    genre: "Superhero / Action",
    rating: 4.9,
    likes: "12.4K",
    synopsis: {
      en: "Myanmar's first original superhero arises to defend the ancient Golden Pagoda from mysterious interstellar invaders.",
      mm: "ရွှေတိဂုံစေတီတော်မြတ်ကြီးကို လျှို့ဝှက်ဆန်းကြယ်တဲ့ ဂြိုဟ်သားတွေရဲ့ ရန်ကနေ ကာကွယ်ဖို့ မြန်မာနိုင်ငံရဲ့ ပထမဆုံး စူပါဟီးရိုး ပေါ်ထွက်လာပုံ။"
    },
    panels: [
      {
        id: 1,
        illustrationText: "🌅",
        caption: {
          en: "Yangon, 2026. A peaceful dawn over the ancient Shwedagon Pagoda...",
          mm: "ရန်ကုန်မြို့၊ ၂၀၂၆ ခုနှစ်။ ရှေးဟောင်းရွှေတိဂုံစေတီတော်မြတ်ကြီးအထက်မှ အေးချမ်းသာယာလှသော အရုဏ်ဦးအချိန်..."
        },
        dialogue: null,
        xOffset: -10,
        yOffset: -5
      },
      {
        id: 2,
        illustrationText: "🛸⚡",
        caption: {
          en: "Suddenly, dark clouds gather and giant obelisks descend from the sky!",
          mm: "ရုတ်တရက်ဆိုသလို ကောင်းကင်ယံမှ မည်းမှောင်သောတိမ်တိုက်များနှင့်အတူ ဧရာမ ကျောက်တိုင်များ ပျံသန်းဆင်းသက်လာသည်!"
        },
        dialogue: {
          en: "What is that energy source? Scan the pagoda area!",
          mm: "အဲဒီ စွမ်းအင်အရင်းအမြစ်က ဘာလဲ? စေတီတော်ပတ်ဝန်းကျင်ကို စကင်န်ဖတ်စမ်း!"
        },
        speaker: "Invader Commander",
        xOffset: 15,
        yOffset: 10
      },
      {
        id: 3,
        illustrationText: "🦸🔥",
        caption: {
          en: "Unleashing the mythical Ruby of Mogok, NAY LINN transforms into CAPTAIN YANGON!",
          mm: "မိုးကုတ်ပတ္တမြားမြတ်၏ စွမ်းအင်ကို အသုံးပြု၍ နေလင်းသည် ကပ္ပတိန်ရန်ကုန်အဖြစ် အသွင်ပြောင်းလဲလိုက်သည်!"
        },
        dialogue: {
          en: "Not on my watch, invaders! This land is protected!",
          mm: "ငါရှိနေသရွေ့တော့ မင်းတို့မအောင်မြင်စေရဘူး ဂြိုဟ်သားတွေ! ဒီမြေကို ငါကာကွယ်မယ်!"
        },
        speaker: "Captain Yangon",
        xOffset: -5,
        yOffset: 25
      },
      {
        id: 4,
        illustrationText: "💥🥋🚀",
        caption: {
          en: "With a singular seismic punch, the alien mothership is sent reeling back into orbit!",
          mm: "စွမ်းအားပြင်းထုချက်တစ်ခုတည်းဖြင့် ဂြိုဟ်သားမိခင်ယာဉ်ကြီးအား ကမ္ဘာ့ပတ်လမ်းကြောင်းပြင်ပသို့ ပြန်လည်မောင်းထုတ်လိုက်နိုင်သည်!"
        },
        dialogue: null,
        xOffset: 25,
        yOffset: -15
      }
    ]
  },
  {
    id: 'c2',
    title: "White Merak",
    genre: "Fantasy / Mythological",
    rating: 4.8,
    likes: "8.9K",
    synopsis: {
      en: "A young monk in Bagan discovers a secret scripture containing the spirit of the mythical white peacock.",
      mm: "ပုဂံခေတ်က ကိုရင်ငယ်တစ်ပါးသည် လျှို့ဝှက်ကျမ်းစာတစ်စောင်ကို တွေ့ရှိခဲ့ပြီး ဒဏ္ဍာရီလာ ဒေါင်းဖြူမင်း၏ စွမ်းအားများကို ရရှိခဲ့သည်။"
    },
    panels: [
      {
        id: 1,
        illustrationText: "🛕📜",
        caption: {
          en: "Deep within an ancient temple chamber in Bagan...",
          mm: "ပုဂံမြို့ဟောင်းရဲ့ ရှေးဟောင်းဘုရားဂူနံရံတစ်ခုရဲ့ လျှို့ဝှက်ခန်းမထဲမှာ..."
        },
        dialogue: null,
        xOffset: 0,
        yOffset: 0
      },
      {
        id: 2,
        illustrationText: "✨🦚",
        caption: {
          en: "An ancient glowing scroll reveals itself as the seals break.",
          mm: "ရှေးဟောင်းအလင်းတန်းများဖြာထွက်နေတဲ့ ကျမ်းစာလိပ်ကြီးဟာ တံဆိပ်များ ပွင့်အပြီးမှာ ပေါ်လာခဲ့သည်။"
        },
        dialogue: {
          en: "You have been chosen to bear the wings of the Merak.",
          mm: "မင်းဟာ ဒေါင်းဖြူမင်းရဲ့ အတောင်ပံတွေကို ဆက်ခံဖို့ ရွေးချယ်ခံရသူဖြစ်တယ်။"
        },
        speaker: "Bagan Sage",
        xOffset: -10,
        yOffset: 15
      }
    ]
  }
];

export default function WhiteMerakSimulator() {
  const [selectedComic, setSelectedComic] = useState<ComicBook>(COMICS[0]);
  const [isMyanmar, setIsMyanmar] = useState(false);
  const [currentPanelIndex, setCurrentPanelIndex] = useState(0);
  const [readingMode, setReadingMode] = useState<boolean>(false);
  const [liked, setLiked] = useState(false);

  const handleNextPanel = () => {
    if (currentPanelIndex < selectedComic.panels.length - 1) {
      setCurrentPanelIndex(currentPanelIndex + 1);
    } else {
      // Loop or finish
      setReadingMode(false);
      setCurrentPanelIndex(0);
    }
  };

  const handlePrevPanel = () => {
    if (currentPanelIndex > 0) {
      setCurrentPanelIndex(currentPanelIndex - 1);
    }
  };

  const currentPanel = selectedComic.panels[currentPanelIndex];

  return (
    <div className="w-full h-full bg-zinc-950 text-white font-sans flex flex-col relative overflow-hidden select-none">
      {/* App Header */}
      <div className="bg-red-950/20 border-b border-red-900/30 px-4 py-3 flex items-center justify-between z-10">
        <div className="flex items-center gap-1.5">
          <BookOpen className="text-red-500" size={18} />
          <div>
            <h1 className="text-xs font-black tracking-tight text-white uppercase font-display">White Merak Comics</h1>
            <p className="text-[8px] text-red-400 font-semibold uppercase tracking-widest">Bilingual Comic Engine</p>
          </div>
        </div>
        
        {/* Bilingual Selector */}
        <button 
          onClick={() => setIsMyanmar(!isMyanmar)}
          className="flex items-center gap-1 bg-red-950/60 border border-red-800/40 rounded px-2 py-0.5 text-[9px] hover:bg-red-900/40 transition-colors"
        >
          <Languages size={10} className="text-red-400" />
          <span className="font-bold text-zinc-300 font-mono">{isMyanmar ? 'မြန်မာ' : 'EN'}</span>
        </button>
      </div>

      {!readingMode ? (
        /* DISCOVER / CATALOG SCREEN */
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* Featured Comic Hero Panel */}
          <div className="bg-gradient-to-tr from-red-950/40 to-zinc-900 border border-red-900/20 rounded-xl p-4 relative overflow-hidden shadow-md">
            <div className="absolute right-0 top-0 text-7xl select-none opacity-20 -mr-2">🦸</div>
            <div className="space-y-1 max-w-[70%]">
              <span className="text-[8px] bg-red-600/20 text-red-400 font-bold px-1.5 py-0.5 rounded uppercase">Featured</span>
              <h2 className="text-base font-bold font-display tracking-tight text-white">{selectedComic.title}</h2>
              <p className="text-[10px] text-zinc-400 line-clamp-2">
                {isMyanmar ? selectedComic.synopsis.mm : selectedComic.synopsis.en}
              </p>
            </div>
            
            <div className="flex gap-4 items-center mt-3 text-[10px] text-zinc-400">
              <span className="flex items-center gap-1"><Star size={10} className="text-amber-500 fill-amber-500" /> {selectedComic.rating}</span>
              <span className="flex items-center gap-1"><ThumbsUp size={10} className="text-red-400" /> {selectedComic.likes} Likes</span>
            </div>

            <button 
              onClick={() => { setReadingMode(true); setCurrentPanelIndex(0); }}
              className="w-full bg-red-700 hover:bg-red-600 text-white text-xs font-bold py-2 rounded-lg mt-3 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles size={12} />
              <span>{isMyanmar ? 'အခုဖတ်ရန်' : 'Read Immersive Comics'}</span>
            </button>
          </div>

          {/* Catalog Section */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
              <Flame size={12} className="text-amber-500" />
              <span>Popular Originals</span>
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {COMICS.map(comic => (
                <button
                  key={comic.id}
                  onClick={() => setSelectedComic(comic)}
                  className={`p-2.5 rounded-lg border text-left space-y-1 transition-all ${selectedComic.id === comic.id ? 'bg-red-950/10 border-red-900/40' : 'bg-zinc-900/60 border-zinc-800'}`}
                >
                  <div className="text-xl">
                    {comic.id === 'c1' ? '🌅🦸' : '🦚🏛️'}
                  </div>
                  <h4 className="text-xs font-bold truncate text-zinc-200">{comic.title}</h4>
                  <p className="text-[8px] text-zinc-500 font-medium uppercase truncate">{comic.genre}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Technical Info Note */}
          <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-lg p-3 text-[10px] text-zinc-400 leading-relaxed flex items-start gap-2">
            <Info size={14} className="text-red-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-zinc-300 block">Nay Oo Linn's CTO Milestone</span>
              <span>White Merak was developed as Myanmar's pioneering digital comic reader. Developed in 2016, it incorporated custom frame-clipping techniques, and dual-language instant translation matrices.</span>
            </div>
          </div>
        </div>
      ) : (
        /* IMMERSIVE PARALLAX COMIC READER SCREEN */
        <div className="flex-1 flex flex-col justify-between p-3 relative bg-zinc-950">
          
          {/* Reader Top Controls */}
          <div className="flex justify-between items-center bg-zinc-900/80 p-2 rounded-lg border border-zinc-800 mb-2">
            <button 
              onClick={() => setReadingMode(false)}
              className="text-xs text-red-400 font-bold hover:underline flex items-center gap-0.5"
            >
              <ChevronLeft size={14} />
              <span>Catalog</span>
            </button>
            <span className="text-[10px] font-bold font-mono text-zinc-400">
              PANEL {currentPanelIndex + 1} / {selectedComic.panels.length}
            </span>
          </div>

          {/* Dynamic Comic Panel Box with Parallax Offset Effect */}
          <div className="flex-1 bg-zinc-900 border-2 border-red-900/30 rounded-xl relative overflow-hidden flex flex-col justify-between p-3 shadow-inner">
            
            {/* The Illustration Panel utilizing motion animation for guided zooming and offsets */}
            <div className="flex-1 flex items-center justify-center relative overflow-hidden">
              <motion.div
                key={currentPanel.id}
                initial={{ scale: 0.85, opacity: 0, x: currentPanel.xOffset * -1.5, y: currentPanel.yOffset * -1.5 }}
                animate={{ scale: 1.05, opacity: 1, x: currentPanel.xOffset, y: currentPanel.yOffset }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="text-7xl drop-shadow-[0_10px_20px_rgba(239,68,68,0.2)] font-bold select-none cursor-pointer"
              >
                {currentPanel.illustrationText}
              </motion.div>
            </div>

            {/* Speach bubble / Dialogue if present */}
            {currentPanel.dialogue && (
              <motion.div 
                key={`bubble-${currentPanel.id}`}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white text-zinc-950 p-2.5 rounded-xl border border-zinc-300 relative max-w-[85%] mx-auto shadow-md mb-2"
              >
                <div className="absolute -bottom-1.5 left-6 w-3 h-3 bg-white rotate-45 border-r border-b border-zinc-300" />
                <span className="text-[8px] font-extrabold uppercase text-red-600 tracking-wider block mb-0.5">{currentPanel.speaker}</span>
                <p className="text-[10px] font-medium leading-tight">
                  {isMyanmar ? currentPanel.dialogue.mm : currentPanel.dialogue.en}
                </p>
              </motion.div>
            )}

            {/* Caption Panel at bottom of cell */}
            <div className="bg-zinc-950/90 border border-zinc-800 p-2.5 rounded-lg">
              <p className="text-[10px] text-zinc-300 leading-normal">
                {isMyanmar ? currentPanel.caption.mm : currentPanel.caption.en}
              </p>
            </div>

          </div>

          {/* Reader Footer Controls */}
          <div className="flex items-center justify-between gap-3 mt-3">
            <button 
              onClick={handlePrevPanel}
              disabled={currentPanelIndex === 0}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 disabled:opacity-40 text-white cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Quick interactive indicators */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${liked ? 'text-red-500' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                <ThumbsUp size={12} className={liked ? 'fill-red-500' : ''} />
                <span>{liked ? 'Liked!' : 'Like'}</span>
              </button>
              <button className="text-zinc-500 hover:text-zinc-300 flex items-center gap-1 text-[11px] font-semibold">
                <Share2 size={12} />
                <span>Share</span>
              </button>
            </div>

            <button 
              onClick={handleNextPanel}
              className="p-2 rounded-lg bg-red-700 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <span>{currentPanelIndex === selectedComic.panels.length - 1 ? 'Finish' : 'Next'}</span>
              <ChevronRight size={16} />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
