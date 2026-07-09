import { useEffect, useState } from 'react';
import { getSurahs } from './api';
import { Surah } from './types';
import { SurahCard } from './components/SurahCard';
import { SurahDetailView } from './components/SurahDetailView';
import { Player } from './components/Player';
import { BookOpen, Search } from 'lucide-react';

export default function App() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewedSurahId, setViewedSurahId] = useState<number | null>(null);

  // Player State
  const [playingSurahId, setPlayingSurahId] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    getSurahs().then(data => {
      setSurahs(data);
      setLoading(false);
    }).catch(console.error);
  }, []);

  const filteredSurahs = surahs.filter(s =>
    s.namaLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.arti.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const playingSurah = surahs.find(s => s.nomor === playingSurahId) || null;

  const handleNextSurah = () => {
    if (playingSurahId && playingSurahId < 114) {
      setPlayingSurahId(playingSurahId + 1);
      setIsPlaying(true);
    }
  };

  const handlePrevSurah = () => {
    if (playingSurahId && playingSurahId > 1) {
      setPlayingSurahId(playingSurahId - 1);
      setIsPlaying(true);
    }
  };

  const handlePlaySurah = (nomor: number) => {
    if (playingSurahId === nomor) {
      setIsPlaying(!isPlaying); // Toggle jika surah yang sama diklik
    } else {
      setPlayingSurahId(nomor);
      setIsPlaying(true);
    }
  };

  return (
    <div className={`min-h-screen bg-[#050505] text-[#e0e0e0] transition-all ${playingSurahId ? 'pb-32' : 'pb-8'} scroll-hide`}>
      <header className="h-16 border-b border-white/10 glass shrink-0 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto h-full px-4 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => setViewedSurahId(null)}
          >
            <div className="w-10 h-10 bg-[#c5a059] rounded-lg items-center justify-center text-black font-bold hidden sm:flex">
              <BookOpen size={24} />
            </div>
            <div>
              <h1 className="font-semibold text-lg leading-none text-[#e0e0e0]">Al-Qur'an Al-Kareem</h1>
              <span className="text-[10px] text-[#c5a059] tracking-[0.2em] uppercase">Digital Library & Player</span>
            </div>
          </div>
          {!viewedSurahId && (
            <div className="relative w-full sm:w-auto flex-1 sm:flex-none max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Search Surah..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 hover:bg-white/10 text-[#e0e0e0] placeholder-white/40 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#c5a059] transition-all border border-white/10"
              />
            </div>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-[#c5a059] space-y-4">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#c5a059]"></div>
            <p className="font-medium text-[#e0e0e0]">Memuat Data Al-Qur'an...</p>
          </div>
        ) : viewedSurahId ? (
          <SurahDetailView
            nomor={viewedSurahId}
            onBack={() => setViewedSurahId(null)}
            onPlay={() => handlePlaySurah(viewedSurahId)}
            isPlaying={isPlaying && playingSurahId === viewedSurahId}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {filteredSurahs.map(surah => (
              <SurahCard
                key={surah.nomor}
                surah={surah}
                onClick={() => setViewedSurahId(surah.nomor)}
                onPlay={() => handlePlaySurah(surah.nomor)}
                isPlaying={isPlaying && playingSurahId === surah.nomor}
              />
            ))}
            {filteredSurahs.length === 0 && (
              <div className="col-span-full text-center py-20 text-white/40">
                Surah tidak ditemukan.
              </div>
            )}
          </div>
        )}
      </main>

      <Player
        currentSurah={playingSurah}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onNext={handleNextSurah}
        onPrev={handlePrevSurah}
        onEnded={handleNextSurah}
      />
    </div>
  );
}
