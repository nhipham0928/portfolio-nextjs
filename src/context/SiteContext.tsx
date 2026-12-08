'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from 'react';

interface SiteContextValue {
  isLightMode: boolean;
  toggleTheme: () => void;
  isPlaying: boolean;
  startMusic: () => void;
  stopMusic: () => void;
  toggleMusic: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [isLightMode, setIsLightMode] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('theme') === 'light';
    setIsLightMode(saved);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.body.classList.toggle('light-mode', isLightMode);
    window.localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
  }, [isLightMode, mounted]);

  const toggleTheme = useCallback(() => {
    setIsLightMode((prev) => !prev);
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.3;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => console.log('Trình duyệt chặn phát âm thanh:', err));
  }, []);

  const stopMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const toggleMusic = useCallback(() => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [isPlaying, startMusic, stopMusic]);

  return (
    <SiteContext.Provider
      value={{
        isLightMode,
        toggleTheme,
        isPlaying,
        startMusic,
        stopMusic,
        toggleMusic,
      }}
    >
      {children}
      <audio ref={audioRef} id="background-music" loop preload="auto">
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite phải được dùng bên trong SiteProvider');
  }
  return ctx;
}