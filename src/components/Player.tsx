import { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { Surah } from '../types';

interface PlayerProps {
  currentSurah: Surah | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onEnded: () => void;
}

export function Player({ currentSurah, isPlaying, onTogglePlay, onNext, onPrev, onEnded }: PlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSurah]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const m = Math.floor(time / 60).toString().padStart(2, '0');
    const s = Math.floor(time % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  if (!currentSurah) return null;

  // Menggunakan Misyari Rasyid Al-Afasi (05)
  const audioUrl = currentSurah.audioFull['05'];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-[#0a0a0a] border-t border-white/10 flex items-center px-4 md:px-8 z-50">
      <audio
        ref={audioRef}
        src={audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={onEnded}
      />
      
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between gap-4">
        {/* Left Side: Info */}
        <div className="flex items-center space-x-4 w-1/3">
          <div className="hidden sm:flex w-12 h-12 bg-[#1a1a1a] rounded-lg border border-white/10 items-center justify-center">
            <svg className="w-6 h-6 text-[#c5a059]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate text-[#e0e0e0]">{currentSurah.namaLatin}</p>
            <p className="text-[10px] text-[#c5a059] uppercase tracking-wider truncate">Mishary Rashid Alafasy</p>
          </div>
        </div>

        {/* Center: Controls & Progress */}
        <div className="flex-1 flex flex-col items-center max-w-md">
          <div className="flex items-center space-x-8 mb-2">
            <button onClick={onPrev} className="text-white/40 hover:text-white transition-colors">
              <SkipBack size={20} fill="currentColor" />
            </button>
            <button onClick={onTogglePlay} className="w-12 h-12 bg-[#c5a059] rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform">
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={onNext} className="text-white/40 hover:text-white transition-colors">
              <SkipForward size={20} fill="currentColor" />
            </button>
          </div>
          <div className="w-full flex items-center space-x-3">
            <span className="text-[10px] text-white/30 font-mono w-10 text-right">{formatTime(progress)}</span>
            <div className="flex-1 h-1 bg-white/10 rounded-full relative overflow-hidden group">
              <div className="absolute top-0 left-0 h-full bg-[#c5a059] rounded-full transition-all duration-300 ease-linear" style={{ width: `${(progress / (duration || 1)) * 100}%` }}></div>
            </div>
            <span className="text-[10px] text-white/30 font-mono w-10">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Right Side: Spacer */}
        <div className="hidden md:flex w-1/3 justify-end"></div>
      </div>
    </div>
  );
}
