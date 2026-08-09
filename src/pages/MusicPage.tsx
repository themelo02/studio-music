import React, { useState, useEffect } from 'react';
import { Track, Beat } from '../types';
import { useData } from '../context/DataContext';
import { useAudio } from '../context/AudioContext';
import { LyricModal } from '../components/LyricModal';
import { BeatLicenseModal } from '../components/BeatLicenseModal';
import { 
  Search, 
  Play, 
  Pause, 
  Download, 
  Disc, 
  FileText, 
  Flame,
  Sliders,
  ShoppingBag,
  Sparkles,
  Music2,
  Radio
} from 'lucide-react';

interface MusicPageProps {
  initialGenre?: string;
}

export const MusicPage: React.FC<MusicPageProps> = ({ initialGenre = 'Todos' }) => {
  const { tracks, beats, incrementDownload } = useData();
  const { currentItem, isPlaying, playItem } = useAudio();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>(initialGenre);
  const [mediaFilter, setMediaFilter] = useState<'all' | 'tracks' | 'instrumentals'>('all');
  const [selectedTrackForLyric, setSelectedTrackForLyric] = useState<Track | null>(null);
  const [selectedBeatForLicense, setSelectedBeatForLicense] = useState<Beat | null>(null);

  useEffect(() => {
    if (initialGenre) {
      setSelectedGenre(initialGenre);
    }
  }, [initialGenre]);

  // Genres requested by user: Kuduro, Kizomba, Semba, Tarrachinha, Afro House, Afrobeats, Amapiano, Trap, Hip-Hop / Rap, R&B + Instrumentais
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

  // Combined item representation for unified view under MÚSICAS
  type MusicItem = 
    | { itemType: 'track'; data: Track }
    | { itemType: 'beat'; data: Beat };

  const allItems: MusicItem[] = [
    ...tracks.map((t) => ({ itemType: 'track' as const, data: t })),
    ...beats.map((b) => ({ itemType: 'beat' as const, data: b })),
  ];

  const filteredItems = allItems.filter(({ itemType, data }) => {
    // Media filter (all vs tracks vs instrumentals)
    if (mediaFilter === 'tracks' && itemType !== 'track') return false;
    if (mediaFilter === 'instrumentals' && itemType !== 'beat') return false;

    // Search filter
    const titleMatch = data.title.toLowerCase().includes(searchTerm.toLowerCase());
    const artistOrProducerMatch = 'artist' in data 
      ? data.artist.toLowerCase().includes(searchTerm.toLowerCase())
      : data.producer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSearch = titleMatch || artistOrProducerMatch;

    // Genre filter
    const matchesGenre = selectedGenre === 'Todos' || data.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  const handleDownloadTrack = (track: Track) => {
    incrementDownload('track', track.id);
    const link = document.createElement('a');
    link.href = track.audioUrl;
    link.download = `${track.title} - ${track.artist} (Melo Music Record).mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-['Outfit'] space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1a1b26] p-8 rounded-3xl border border-[#ffd700]/30 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-3">
            <Disc className="w-4 h-4 animate-spin-slow" />
            <span>Melo Music Record • Catálogo Completo</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight font-['Montserrat']">
            Todas as <span className="text-[#ffd700]">Músicas & Instrumentais</span>
          </h1>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            Aqui você encontra todos os ritmos e produções do Som do Gueto: Kuduro, Kizomba, Semba, Tarrachinha, Afro House, Afrobeats, Amapiano, Trap, Hip-Hop, R&B e Instrumentais para cantar ou licenciar.
          </p>
        </div>
      </div>

      {/* Main Filter Toolbar */}
      <div className="flex flex-col gap-5 bg-[#12131c] p-5 rounded-2xl border border-gray-800">
        
        {/* Media Type Tabs (Todas | Cantadas | Instrumentais) */}
        <div className="flex items-center gap-2 border-b border-gray-800 pb-3 flex-wrap">
          <button
            onClick={() => setMediaFilter('all')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition-all ${
              mediaFilter === 'all'
                ? 'bg-[#ffd700] text-black shadow-md shadow-[#ffd700]/20'
                : 'bg-[#181924] text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Tudo ({allItems.length})</span>
          </button>

          <button
            onClick={() => setMediaFilter('tracks')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition-all ${
              mediaFilter === 'tracks'
                ? 'bg-[#ffd700] text-black shadow-md shadow-[#ffd700]/20'
                : 'bg-[#181924] text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Music2 className="w-4 h-4" />
            <span>Músicas Cantadas ({tracks.length})</span>
          </button>

          <button
            onClick={() => setMediaFilter('instrumentals')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition-all ${
              mediaFilter === 'instrumentals'
                ? 'bg-[#ffd700] text-black shadow-md shadow-[#ffd700]/20'
                : 'bg-[#181924] text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Instrumentais / Beats ({beats.length})</span>
          </button>
        </div>

        {/* Search & Genre Selector */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por música, artista ou produtor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#181924] border border-gray-700 focus:border-[#ffd700] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white outline-none"
            />
          </div>

          {/* Genre Pills */}
          <div className="w-full md:w-auto overflow-x-auto pb-1 scrollbar-none">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-bold uppercase flex items-center gap-1 shrink-0">
                <Flame className="w-3.5 h-3.5 text-[#ffd700]" /> Estilos:
              </span>
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGenre(g)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold uppercase whitespace-nowrap transition-all ${
                    selectedGenre === g
                      ? 'bg-[#ffd700] text-black font-black'
                      : 'bg-[#181924] text-gray-400 hover:text-white border border-gray-800'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Grid of All Music & Instrumentals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((entry) => {
          if (entry.itemType === 'track') {
            const track = entry.data;
            const isThisPlaying = currentItem?.id === track.id && isPlaying;
            return (
              <div 
                key={track.id}
                className="bg-[#14151e] border border-gray-800 hover:border-[#ffd700]/50 rounded-2xl p-5 shadow-xl transition-all hover:scale-[1.01] flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-900 border border-gray-800">
                      <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" />
                      <button
                        onClick={() => playItem({
                          id: track.id,
                          title: track.title,
                          artistOrProducer: track.artist,
                          coverUrl: track.coverUrl,
                          audioUrl: track.audioUrl,
                          type: 'track',
                          freeDownload: track.freeDownload,
                        })}
                        className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/20"
                      >
                        <div className="w-10 h-10 rounded-full bg-[#ffd700] text-black flex items-center justify-center">
                          {isThisPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
                        </div>
                      </button>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] bg-[#ffd700]/10 text-[#ffd700] font-extrabold px-2 py-0.5 rounded border border-[#ffd700]/30 uppercase">
                          {track.genre}
                        </span>
                        <span className="text-[10px] bg-blue-500/10 text-blue-400 font-bold px-1.5 py-0.5 rounded border border-blue-500/20 uppercase">
                          Vocal
                        </span>
                      </div>
                      <h3 className="font-extrabold text-lg text-white truncate mt-1 group-hover:text-[#ffd700] transition-colors">
                        {track.title}
                      </h3>
                      <p className="text-xs text-gray-400 font-semibold truncate">
                        {track.artist}
                      </p>
                      <p className="text-[11px] text-gray-500 mt-1 font-mono">
                        {track.downloadsCount} downloads
                      </p>
                    </div>
                  </div>

                  {track.description && (
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4 bg-[#181924] p-2.5 rounded-lg border border-gray-800/80">
                      {track.description}
                    </p>
                  )}
                </div>

                {/* Action Toolbar */}
                <div className="pt-3 border-t border-gray-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedTrackForLyric(track)}
                    className="text-xs text-gray-300 hover:text-[#ffd700] flex items-center gap-1 font-bold"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#ffd700]" />
                    <span>Letra</span>
                  </button>

                  <button
                    onClick={() => handleDownloadTrack(track)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#ffd700] to-[#f59e0b] text-black font-extrabold text-xs uppercase tracking-wider hover:scale-105 transition-transform shadow-md shadow-[#ffd700]/15"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                </div>

              </div>
            );
          } else {
            // BEAT / INSTRUMENTAL
            const beat = entry.data;
            const isThisPlaying = currentItem?.id === beat.id && isPlaying;
            return (
              <div 
                key={beat.id}
                className="bg-[#141520] border border-[#ffd700]/30 hover:border-[#ffd700] rounded-2xl p-5 shadow-xl transition-all hover:scale-[1.01] flex flex-col justify-between group relative"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-900 border border-gray-800">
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
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] bg-[#ffd700]/10 text-[#ffd700] font-extrabold px-2 py-0.5 rounded border border-[#ffd700]/30 uppercase">
                          {beat.genre}
                        </span>
                        <span className="text-[10px] bg-amber-500/10 text-amber-400 font-black px-1.5 py-0.5 rounded border border-amber-500/20 uppercase">
                          Instrumental
                        </span>
                      </div>
                      <h3 className="font-extrabold text-lg text-white truncate mt-1 group-hover:text-[#ffd700] transition-colors">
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

                  <div className="flex items-center gap-1 flex-wrap mb-4">
                    {beat.tags.map((tag, idx) => (
                      <span key={idx} className="text-[10px] bg-[#1a1b28] text-gray-400 px-2 py-0.5 rounded border border-gray-800">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase font-bold block">Licença</span>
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
          }
        })}
      </div>

      {selectedTrackForLyric && (
        <LyricModal 
          track={selectedTrackForLyric} 
          onClose={() => setSelectedTrackForLyric(null)} 
        />
      )}

      {selectedBeatForLicense && (
        <BeatLicenseModal 
          beat={selectedBeatForLicense} 
          onClose={() => setSelectedBeatForLicense(null)} 
        />
      )}

    </div>
  );
};
