import { Play, Pause } from 'lucide-react';
import { Surah } from '../types';

interface Props {
  surah: Surah;
  onClick: () => void;
  onPlay: (e: React.MouseEvent) => void;
  isPlaying: boolean;
}

export function SurahCard({ surah, onClick, onPlay, isPlaying }: Props) {
  return (
    <div
      onClick={onClick}
      className={`rounded-xl p-4 cursor-pointer transition-all flex flex-col justify-between group border ${isPlaying ? 'active-surah border-[#c5a059]/30' : 'bg-white/5 hover:bg-white/10 border-white/10'}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#c5a059]/10 text-[#c5a059] rounded-lg flex items-center justify-center font-mono text-xs">
            {surah.nomor.toString().padStart(3, '0')}
          </div>
          <div>
            <h3 className="text-sm font-medium text-[#e0e0e0]">{surah.namaLatin}</h3>
            <p className="text-[10px] text-white/40 italic">{surah.arti}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="font-arabic text-xl text-[#c5a059] opacity-80 group-hover:opacity-100 transition-opacity">{surah.nama}</div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
        <span className="text-[10px] text-white/30 uppercase">{surah.jumlahAyat} Ayat • {surah.tempatTurun}</span>
        <button
          onClick={(e) => { e.stopPropagation(); onPlay(e); }}
          className={`p-2 rounded-full transition-colors ${isPlaying ? 'bg-[#c5a059] text-black shadow-md' : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'}`}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
        </button>
      </div>
    </div>
  );
}
