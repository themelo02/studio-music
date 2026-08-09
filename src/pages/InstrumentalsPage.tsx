import React, { useState } from 'react';
import { Beat } from '../types';
import { useData } from '../context/DataContext';
import { useAudio } from '../context/AudioContext';
import { BeatLicenseModal } from '../components/BeatLicenseModal';
import { 
  Sliders, 
  Search, 
  Play, 
  Pause, 
  Download, 
  ShoppingBag, 
  Sparkles,
  Radio,
  Flame,
  Music2
} from 'lucide-react';

export const InstrumentalsPage: React.FC = () => {
  const { beats } = useData();
  const { currentItem, isPlaying, playItem } = useAudio();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('Todos');
  const [selectedBeatForLicense, setSelectedBeatForLicense] = useState<Beat | null>(null);

  // Filter genres including the requested styles:
  const genres = [
    'Todos', 
    'Kuduro', 
    'Kizomba', 
    'Semba', 
    'Tarrachinha', 
    'Afro House', 
    'Afrobeats', 
    'Amapiano', 
    'Trap', 
    'Hip-Hop / Rap', 
    'R&B'
  ];

  const filteredBeats = beats.filter((b) => {
    const matchesSearch = b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.producer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesGenre = selectedGenre === 'Todos' || b.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-['Outfit'] space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1a1b26] p-8 rounded-3xl border-2 border-[#ffd700]/30 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-3">
            <Sliders className="w-4 h-4" />
            <span>Catálogo Completo de Instrumentais & Backing Tracks</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight font-['Montserrat']">
            Instrumentais <span className="text-[#ffd700]">Melo Beats</span>
          </h1>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            Navegue pelo catálogo exclusivo de bases instrumentais produzidas nos estilos Kuduro, Kizomba, Semba, Tarrachinha, Afro House, Afrobeats, Amapiano, Trap, Hip-Hop e R&B.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-4 bg-[#12131c] p-5 rounded-2xl border border-gray-800">
        
        {/* Search */}
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por ritmo, BPM ou nome do instrumental..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#181924] border border-gray-700 focus:border-[#ffd700] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white outline-none"
          />
        </div>

        {/* Style Filters */}
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#ffd700]" />
            Filtrar por Estilo Musical:
          </p>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold uppercase whitespace-nowrap transition-all ${
                  selectedGenre === g
                    ? 'bg-[#ffd700] text-black shadow-md shadow-[#ffd700]/20 scale-105'
                    : 'bg-[#181924] text-gray-400 hover:text-white border border-gray-800'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Grid of Instrumentals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBeats.map((beat) => {
          const isThisPlaying = currentItem?.id === beat.id && isPlaying;
          return (
            <div 
              key={beat.id}
              className="bg-[#141520] border border-gray-800 hover:border-[#ffd700]/50 p-5 rounded-2xl shadow-xl flex flex-col justify-between group transition-all hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-900 border border-gray-700">
                    <img src={beat.coverUrl} alt={beat.title} className="w-full h-full object-cover" />
                    <button
                      onClick={() => playItem({
                        id: beat.id,
                        title: beat.title,
                        artistOrProducer: beat.producer,
                        coverUrl: beat.coverUrl,
                        audioUrl: beat.audioUrl,
                        type: 'beat',
                        priceBrl: beat.mp3Price,
                      })}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/20"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#ffd700] text-black flex items-center justify-center shadow-lg">
                        {isThisPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
                      </div>
                    </button>
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] bg-[#ffd700]/10 text-[#ffd700] font-black px-2 py-0.5 rounded border border-[#ffd700]/30 uppercase">
                      {beat.genre}
                    </span>
                    <h3 className="font-extrabold text-lg text-white truncate mt-1">
                      {beat.title}
                    </h3>
                    <p className="text-xs text-gray-400">
                      Prod. <span className="text-[#ffd700] font-bold">{beat.producer}</span>
                    </p>
                    <p className="text-xs text-gray-400 font-mono mt-1">
                      {beat.bpm} BPM • {beat.musicalKey}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap mb-4">
                  {beat.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] bg-[#1a1b28] text-gray-400 px-2 py-0.5 rounded border border-gray-800">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-500 uppercase font-bold block">Licença MP3</span>
                  <span className="text-lg font-black text-[#ffd700]">R$ {beat.mp3Price.toFixed(2)}</span>
                </div>

                <button
                  onClick={() => setSelectedBeatForLicense(beat)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ffd700] to-[#f59e0b] text-black font-extrabold text-xs uppercase tracking-wider hover:scale-105 transition-transform shadow-md shadow-[#ffd700]/15"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Licenciar Beat</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {selectedBeatForLicense && (
        <BeatLicenseModal 
          beat={selectedBeatForLicense} 
          onClose={() => setSelectedBeatForLicense(null)} 
        />
      )}

    </div>
  );
};
