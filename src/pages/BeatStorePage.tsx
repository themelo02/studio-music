import React, { useState } from 'react';
import { Beat } from '../types';
import { useData } from '../context/DataContext';
import { useAudio } from '../context/AudioContext';
import { useCart } from '../context/CartContext';
import { BeatLicenseModal } from '../components/BeatLicenseModal';
import { 
  Search, 
  Radio, 
  Play, 
  Pause, 
  ShoppingBag, 
  Flame
} from 'lucide-react';

export const BeatStorePage: React.FC = () => {
  const { beats } = useData();
  const { currentItem, isPlaying, playItem } = useAudio();
  const { addToCart } = useCart();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('Todos');
  const [selectedBeatForLicense, setSelectedBeatForLicense] = useState<Beat | null>(null);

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
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1e1a2b] p-8 rounded-3xl border-2 border-[#ffd700]/40 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-3">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>Mercado de Instrumentais e Licenciamento</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight font-['Montserrat']">
            Loja de <span className="text-[#ffd700]">Beats</span>
          </h1>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            Compre e licencie beats nos estilos Kuduro, Kizomba, Semba, Tarrachinha, Afro House, Afrobeats, Amapiano, Trap, Hip-Hop e R&B. Arquivos em alta qualidade MP3, WAV e Stems para gravação imediata.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-4 bg-[#12131c] p-4 rounded-2xl border border-gray-800">
        
        {/* Search */}
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome, tag ou estilo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#181924] border border-gray-700 focus:border-[#ffd700] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white outline-none"
          />
        </div>

        {/* Genres */}
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#ffd700]" />
            Gênero dos Beats:
          </p>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase whitespace-nowrap transition-all ${
                  selectedGenre === g
                    ? 'bg-[#ffd700] text-black shadow-md shadow-[#ffd700]/20'
                    : 'bg-[#181924] text-gray-400 hover:text-white border border-gray-800'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Beat List Cards */}
      <div className="space-y-4">
        {filteredBeats.map((beat) => {
          const isThisPlaying = currentItem?.id === beat.id && isPlaying;
          return (
            <div 
              key={beat.id}
              className="bg-[#141520] border border-gray-800 hover:border-[#ffd700]/50 p-4 sm:p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl transition-all hover:scale-[1.005]"
            >
              {/* Cover & Title */}
              <div className="flex items-center gap-4 w-full md:w-2/5">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-900 border border-gray-700">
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
                    <div className="w-9 h-9 rounded-full bg-[#ffd700] text-black flex items-center justify-center">
                      {isThisPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black ml-0.5" />}
                    </div>
                  </button>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#ffd700]/10 text-[#ffd700] text-[10px] font-extrabold px-2 py-0.5 rounded uppercase border border-[#ffd700]/30">
                      {beat.genre}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">
                      {beat.bpm} BPM • {beat.musicalKey}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-lg text-white truncate mt-0.5">
                    {beat.title}
                  </h3>
                  <p className="text-xs text-gray-400">
                    Prod. <span className="text-[#ffd700] font-bold">{beat.producer}</span>
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="hidden lg:flex items-center gap-1.5 flex-wrap w-1/4">
                {beat.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] bg-[#1a1b28] text-gray-400 px-2 py-1 rounded border border-gray-800">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Price and License Button */}
              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-gray-800">
                <div className="text-left md:text-right">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">A partir de</p>
                  <p className="text-2xl font-black text-[#ffd700]">R$ {beat.mp3Price.toFixed(2)}</p>
                </div>

                <button
                  onClick={() => setSelectedBeatForLicense(beat)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#ffd700] via-[#f59e0b] to-[#d97706] text-black font-extrabold text-xs uppercase tracking-wider hover:scale-105 transition-transform shadow-lg shadow-[#ffd700]/15"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Opções de Licença</span>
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
