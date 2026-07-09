import { useEffect, useState } from 'react';
import { ArrowLeft, Play, Pause } from 'lucide-react';
import { getSurahDetail } from '../api';
import { SurahDetail } from '../types';

interface Props {
  nomor: number;
  onBack: () => void;
  onPlay: () => void;
  isPlaying: boolean;
}

export function SurahDetailView({ nomor, onBack, onPlay, isPlaying }: Props) {
  const [detail, setDetail] = useState<SurahDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    getSurahDetail(nomor)
      .then(data => {
        setDetail(data);
        setLoading(false);
      })
      .catch(console.error);
  }, [nomor]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#c5a059]"></div>
      </div>
    );
  }

  if (!detail) return null;

  const showBismillah = detail.nomor !== 1 && detail.nomor !== 9;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-[#c5a059] font-medium bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-colors self-start sm:self-auto text-xs"
        >
          <ArrowLeft size={16} />
          Kembali
        </button>
        <button
          onClick={onPlay}
          className={`flex items-center gap-2 px-5 py-2 rounded-full font-medium transition-all shadow-sm w-full sm:w-auto justify-center text-xs ${
            isPlaying ? 'bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/30' : 'bg-[#c5a059] text-black hover:scale-105'
          }`}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          {isPlaying ? 'Sedang Diputar' : 'Putar Murottal Full'}
        </button>
      </div>

      <div className="rounded-2xl p-6 md:p-10 border border-white/5 text-center mb-8 bg-white/5">
        <p className="text-[#c5a059] text-xs uppercase tracking-[0.3em] font-semibold mb-2">Surah {detail.namaLatin}</p>
        <h2 className="text-3xl md:text-4xl font-light tracking-tight italic mb-6">{detail.arti}</h2>
        <div className="font-arabic text-4xl text-[#c5a059] mb-4">{detail.nama}</div>
        <p className="text-white/30 uppercase tracking-widest text-[10px] mb-6">
          Revealed: {detail.tempatTurun} | {detail.jumlahAyat} Verses
        </p>
        <div className="prose prose-sm md:prose-base mx-auto text-white/60">
          <div dangerouslySetInnerHTML={{ __html: detail.deskripsi }} />
        </div>
      </div>

      {showBismillah && (
        <div className="text-center py-8 mb-12">
          <div className="font-arabic text-3xl opacity-80">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
          <div className="mt-4 text-white/40 text-xs italic">Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.</div>
        </div>
      )}

      <div className="space-y-12 p-2 sm:p-8">
        {detail.ayat.map((ayat) => (
          <div key={ayat.nomorAyat} className="flex flex-col space-y-4 border-t border-white/5 pt-8 first:border-0 first:pt-0">
            <div className="flex justify-between items-start">
              <span className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[10px] text-white/40 font-bold shrink-0 mt-2">
                {ayat.nomorAyat}
              </span>
              <div className="font-arabic text-4xl text-right leading-[1.8] flex-1 pl-4 sm:pl-12 text-[#e0e0e0]">
                {ayat.teksArab}
              </div>
            </div>
            <div className="text-[#c5a059] text-xs sm:text-sm font-medium pl-4 sm:pl-12">
              {ayat.teksLatin}
            </div>
            <div className="text-white/60 text-sm pl-4 sm:pl-12 leading-relaxed">
              {ayat.teksIndonesia}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
