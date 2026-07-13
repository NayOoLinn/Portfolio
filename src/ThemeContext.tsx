import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeId = 'cosmic' | 'nordic';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  tagline: string;
  emoji: string;
  bg: string;
  text: string;
  textMuted: string;
  textMutedMore: string;
  cardBg: string;
  cardBorder: string;
  primaryBtn: string;
  secondaryBtn: string;
  accentText: string;
  accentBg: string;
  badgeBg: string;
  fontTitle: string;
  fontBody: string;
  fontMono: string;
  headerBg: string;
  headerBorder: string;
  divider: string;
  dot: string;
  avatarBg: string;
  avatarText: string;
  avatarBorder: string;
  avatarBadge: string;
  avatarBadgeText: string;
  rounded: string;
  shadow: string;
  phoneContainerBg: string;
  phoneBg: string;
  phoneStatusBarText: string;
  phoneAppCardBg: string;
  phoneProgressTrack: string;
  phoneProgressBar: string;
  phoneSwipeBar: string;
  numberColor: string;
}

export const themes: Record<ThemeId, ThemeConfig> = {
  cosmic: {
    id: 'cosmic',
    name: 'Cosmic Obsidian',
    tagline: 'Sleek dark theme, deep space slate, and glowing neon teal indicators.',
    emoji: '🌌',
    bg: 'bg-zinc-950',
    text: 'text-zinc-100',
    textMuted: 'text-zinc-400',
    textMutedMore: 'text-zinc-500',
    cardBg: 'bg-zinc-900/40 backdrop-blur-sm',
    cardBorder: 'border-zinc-800/80',
    primaryBtn: 'bg-teal-500 text-black border-teal-500 hover:bg-teal-400 disabled:bg-zinc-800 disabled:text-zinc-500',
    secondaryBtn: 'bg-teal-500/10 text-teal-400 border-teal-500/20 hover:bg-teal-500/20',
    accentText: 'text-teal-400',
    accentBg: 'bg-teal-500/10',
    badgeBg: 'bg-zinc-950',
    fontTitle: 'font-display',
    fontBody: 'font-sans',
    fontMono: 'font-mono',
    headerBg: 'bg-zinc-950/80',
    headerBorder: 'border-b border-zinc-900/80',
    divider: 'border-zinc-800',
    dot: 'bg-teal-500',
    avatarBg: 'bg-zinc-900',
    avatarText: 'text-white',
    avatarBorder: 'border-teal-500/30',
    avatarBadge: 'bg-teal-500/10 border border-teal-500/20',
    avatarBadgeText: 'text-teal-400 font-extrabold',
    rounded: 'rounded-2xl',
    shadow: 'shadow-md shadow-zinc-950/40',
    phoneContainerBg: 'bg-zinc-950',
    phoneBg: 'bg-zinc-950',
    phoneStatusBarText: 'text-white',
    phoneAppCardBg: 'bg-zinc-900/80 border-zinc-800/80 hover:bg-zinc-800/80 text-white',
    phoneProgressTrack: 'bg-zinc-900',
    phoneProgressBar: 'bg-teal-500',
    phoneSwipeBar: 'bg-zinc-700/80 hover:bg-zinc-400',
    numberColor: 'text-zinc-900',
  },
  nordic: {
    id: 'nordic',
    name: 'Nordic Sage',
    tagline: 'Calming Scandinavian minimalist blend of sage green, forest, and oatmeal.',
    emoji: '🌲',
    bg: 'bg-[#E3E8E5]',
    text: 'text-[#1C2D27]',
    textMuted: 'text-[#1C2D27]/70',
    textMutedMore: 'text-[#1C2D27]/50',
    cardBg: 'bg-[#EDEFEF]',
    cardBorder: 'border-[#1C2D27]/10',
    primaryBtn: 'bg-[#2A3E36] text-[#EDEFEF] border-[#2A3E36] hover:bg-[#2A3E36]/90 disabled:bg-[#2A3E36]/20 disabled:text-[#2A3E36]/40',
    secondaryBtn: 'bg-transparent text-[#2A3E36] border-[#2A3E36]/30 hover:bg-[#2A3E36]/5',
    accentText: 'text-[#2A3E36]',
    accentBg: 'bg-[#D2DBD5]',
    badgeBg: 'bg-[#EDEFEF]',
    fontTitle: 'font-serif',
    fontBody: 'font-sans',
    fontMono: 'font-mono',
    headerBg: 'bg-[#E3E8E5]/90',
    headerBorder: 'border-b border-[#1C2D27]/10',
    divider: 'border-[#1C2D27]/15',
    dot: 'bg-[#2A3E36]',
    avatarBg: 'bg-[#EDEFEF]',
    avatarText: 'text-[#1C2D27]',
    avatarBorder: 'border-[#1C2D27]/10',
    avatarBadge: 'bg-[#2A3E36]',
    avatarBadgeText: 'text-[#EDEFEF]',
    rounded: 'rounded-xl',
    shadow: 'shadow-sm',
    phoneContainerBg: 'bg-[#D2DBD5]',
    phoneBg: 'bg-[#E3E8E5]',
    phoneStatusBarText: 'text-[#1C2D27]',
    phoneAppCardBg: 'bg-[#EDEFEF] border-[#1C2D27]/10 hover:border-[#1C2D27]/30 text-[#1C2D27]',
    phoneProgressTrack: 'bg-[#1C2D27]/10',
    phoneProgressBar: 'bg-[#2A3E36]',
    phoneSwipeBar: 'bg-[#1C2D27]/20 hover:bg-[#1C2D27]/40',
    numberColor: 'text-[#1C2D27]/8',
  },
};

interface ThemeContextType {
  activeTheme: ThemeConfig;
  setTheme: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('portfolio-theme-id');
    return saved === 'nordic' || saved === 'cosmic' ? saved : 'cosmic';
  });

  const activeTheme = themes[themeId];

  const setTheme = (id: ThemeId) => {
    setThemeId(id);
    localStorage.setItem('portfolio-theme-id', id);
  };

  return (
    <ThemeContext.Provider value={{ activeTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
