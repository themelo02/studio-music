import React, { useState } from 'react';
import { PageView, Track, Beat, NewsArticle } from '../types';
import { useData } from '../context/DataContext';
import { useAudio } from '../context/AudioContext';
import { BeatLicenseModal } from '../components/BeatLicenseModal';
import { LyricModal } from '../components/LyricModal';
import { 
  Play, 
  Pause, 
  Download, 
  Disc, 
  Radio, 
  Newspaper, 
  Sparkles, 
  ArrowRight, 
  Headphones, 
  ShieldCheck, 
  Flame, 
  Music2, 
  Mic2,
  TrendingUp,
  FileText
} from 'lucide-react';

interface HomeProps {
  setActivePage: (page: PageView, genre?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ setActivePage }) => {
  const { tracks, beats, news, otherArtists, incrementDownload } = useData();
  const { currentItem, isPlaying, playItem, togglePlay } = useAudio();

  const [selectedBeatForLicense, setSelectedBeatForLicense] = useState<Beat | null>(null);
  const [selectedTrackForLyric, setSelectedTrackForLyric] = useState<Track | null>(null);

  const featuredTracks = tracks.slice(0, 4);
  const featuredBeats = beats.slice(0, 4);
  const featuredNews = news.slice(0, 3);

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
    <div className="space-y-20 pb-16 font-['Outfit']">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#12131d] via-[#0b0c10] to-[#0b0c10] border-b border-[#ffd700]/20 pt-10 pb-20">
        
        {/* Background Urban Ambient Light Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ffd700]/10 blur-[140px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/40 text-[#ffd700] text-xs font-extrabold uppercase tracking-widest mb-6 animate-fadeIn">
            <Flame className="w-4 h-4" />
            <span>A Gravadora Oficial do Gueto</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-none mb-4 font-['Montserrat']">
            MELO MUSIC <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#f59e0b] to-[#d97706] text-glow">RECORD</span>
          </h1>

          {/* Slogan */}
          <p className="text-2xl sm:text-4xl font-extrabold text-[#ffd700] tracking-widest uppercase mb-6 flex items-center justify-center gap-3">
            <span className="w-12 h-0.5 bg-[#ffd700]" />
            SOM DO GUETO
            <span className="w-12 h-0.5 bg-[#ffd700]" />
          </p>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-300 mb-10 leading-relaxed">
            Plataforma oficial de lançamentos musicais, e-commerce de instrumentais de trap, boom bap & funk, e canal de divulgação para novos talentos da periférica.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => { setActivePage('musics'); window.scrollTo({ top: 0 }); }}
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#ffd700] via-[#f59e0b] to-[#d97706] text-black font-extrabold text-sm uppercase tracking-wider hover:scale-105 transition-transform shadow-xl shadow-[#ffd700]/25"
            >
              <Music2 className="w-5 h-5 fill-black" />
              <span>Ouvir Músicas</span>
            </button>

            <button
              onClick={() => { setActivePage('instrumentals'); window.scrollTo({ top: 0 }); }}
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-[#171822] text-white border-2 border-[#ffd700]/40 hover:border-[#ffd700] font-extrabold text-sm uppercase tracking-wider hover:scale-105 transition-transform shadow-lg"
            >
              <Radio className="w-5 h-5 text-[#ffd700]" />
              <span>Ver Instrumentais</span>
            </button>
          </div>

          {/* Quick Genres Showcase Bar */}
          <div className="mt-12 p-4 bg-[#12131c]/90 rounded-2xl border border-[#ffd700]/30 backdrop-blur-md max-w-5xl mx-auto">
            <p className="text-xs font-black text-[#ffd700] uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
              <Flame className="w-4 h-4 text-[#ffd700]" />
              Estilos & Ritmos Musicais do Som do Gueto
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                'Kuduro', 'Kizomba', 'Semba', 'Tarrachinha', 'Afro House', 
                'Afrobeats', 'Amapiano', 'Trap', 'Hip-Hop / Rap', 'R&B'
              ].map((style) => (
                <button
                  key={style}
                  onClick={() => { setActivePage('musics', style); window.scrollTo({ top: 0 }); }}
                  className="px-3.5 py-1.5 rounded-xl bg-[#181924] hover:bg-[#ffd700] text-gray-200 hover:text-black border border-gray-700 hover:border-[#ffd700] text-xs font-black uppercase transition-all duration-200 hover:scale-105"
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16 p-6 rounded-2xl bg-[#12131c]/80 border border-gray-800 backdrop-blur-md">
            <div>
              <p className="text-2xl sm:text-3xl font-black text-[#ffd700]">14.2K+</p>
              <p className="text-xs text-gray-400 font-bold uppercase">Downloads Realizados</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white">100%</p>
              <p className="text-xs text-gray-400 font-bold uppercase">Som Autêntico</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-[#ffd700]">50+</p>
              <p className="text-xs text-gray-400 font-bold uppercase">Beats Exclusivos</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white">24/7</p>
              <p className="text-xs text-gray-400 font-bold uppercase">Download Imediato</p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 1: RECENT RELEASES (MELO MUSIC RECORD) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-gray-800">
          <div>
            <div className="flex items-center gap-2 text-[#ffd700] text-xs font-extrabold uppercase tracking-wider mb-1">
              <Disc className="w-4 h-4" />
              <span>Gravadora Melo Record</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Lançamentos <span className="text-[#ffd700]">Recentes</span>
            </h2>
          </div>

          <button
            onClick={() => { setActivePage('musics'); window.scrollTo({ top: 0 }); }}
            className="flex items-center gap-2 text-sm text-[#ffd700] font-extrabold uppercase hover:underline mt-2 md:mt-0"
          >
            <span>Ver Biblioteca Completa</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTracks.map((track) => {
            const isThisPlaying = currentItem?.id === track.id && isPlaying;
            return (
              <div
                key={track.id}
                className="bg-[#14151e] border border-gray-800 hover:border-[#ffd700]/50 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 shadow-lg group flex flex-col justify-between"
              >
                <div>
                  {/* Artwork + Hover Play Overlay */}
                  <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-gray-900 border border-gray-800">
                    <img 
                      src={track.coverUrl} 
                      alt={track.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                      isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}>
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
                        className="w-14 h-14 rounded-full bg-[#ffd700] text-black flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                      >
                        {isThisPlaying ? <Pause className="w-6 h-6 fill-black" /> : <Play className="w-6 h-6 fill-black ml-1" />}
                      </button>
                    </div>

                    <span className="absolute top-2 left-2 bg-black/80 text-[#ffd700] text-[10px] font-extrabold px-2 py-0.5 rounded border border-[#ffd700]/30 uppercase">
                      {track.genre}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-lg text-white truncate group-hover:text-[#ffd700] transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-semibold truncate mb-3">
                    {track.artist}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedTrackForLyric(track)}
                    className="text-xs text-gray-400 hover:text-white flex items-center gap-1 font-medium"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#ffd700]" />
                    <span>Ver Letra</span>
                  </button>

                  <button
                    onClick={() => handleDownloadTrack(track)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#ffd700]/10 hover:bg-[#ffd700]/20 text-[#ffd700] text-xs font-bold uppercase border border-[#ffd700]/30 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: BEAT STORE SPOTLIGHT */}
      <section className="bg-[#101119] py-16 border-y border-gray-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-gray-800">
            <div>
              <div className="flex items-center gap-2 text-[#ffd700] text-xs font-extrabold uppercase tracking-wider mb-1">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>E-Commerce de Instrumentais</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                Loja de <span className="text-[#ffd700]">Beats</span>
              </h2>
            </div>

            <button
              onClick={() => { setActivePage('beat-store'); window.scrollTo({ top: 0 }); }}
              className="flex items-center gap-2 text-sm text-[#ffd700] font-extrabold uppercase hover:underline mt-2 md:mt-0"
            >
              <span>Ver Todos os Beats</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredBeats.map((beat) => {
              const isThisPlaying = currentItem?.id === beat.id && isPlaying;
              return (
                <div 
                  key={beat.id}
                  className="bg-[#151622] border border-gray-800 hover:border-[#ffd700]/50 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-xl transition-all hover:scale-[1.01]"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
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
                        <div className="w-10 h-10 rounded-full bg-[#ffd700] flex items-center justify-center">
                          {isThisPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
                        </div>
                      </button>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="bg-[#ffd700]/10 text-[#ffd700] text-[10px] font-extrabold px-2 py-0.5 rounded border border-[#ffd700]/30 uppercase">
                          {beat.genre}
                        </span>
                        <span className="text-xs text-gray-400 font-mono font-bold">
                          {beat.bpm} BPM • {beat.musicalKey}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-lg text-white mt-1">
                        {beat.title}
                      </h3>
                      <p className="text-xs text-gray-400">
                        Prod. <span className="text-[#ffd700] font-bold">{beat.producer}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-800">
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] text-gray-400 uppercase font-bold">A partir de</p>
                      <p className="text-xl font-black text-[#ffd700]">R$ {beat.mp3Price.toFixed(2)}</p>
                    </div>

                    <button
                      onClick={() => setSelectedBeatForLicense(beat)}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ffd700] to-[#f59e0b] text-black font-extrabold text-xs uppercase tracking-wider hover:scale-105 transition-transform shadow-md shadow-[#ffd700]/15"
                    >
                      Comprar
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 3: NEWS CAROUSEL / GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-gray-800">
          <div>
            <div className="flex items-center gap-2 text-[#ffd700] text-xs font-extrabold uppercase tracking-wider mb-1">
              <Newspaper className="w-4 h-4" />
              <span>Jornal Som do Gueto</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Novidades <span className="text-[#ffd700]">Musicais</span>
            </h2>
          </div>

          <button
            onClick={() => { setActivePage('news'); window.scrollTo({ top: 0 }); }}
            className="flex items-center gap-2 text-sm text-[#ffd700] font-extrabold uppercase hover:underline mt-2 md:mt-0"
          >
            <span>Ver Blog Completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredNews.map((item) => (
            <div 
              key={item.id}
              onClick={() => { setActivePage('news'); window.scrollTo({ top: 0 }); }}
              className="bg-[#14151e] border border-gray-800 hover:border-[#ffd700]/40 rounded-2xl overflow-hidden shadow-lg group cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video overflow-hidden bg-gray-900">
                  <img src={item.coverUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-[#ffd700] text-black text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs text-gray-500 mb-2 font-mono">
                    {item.publishedAt} • Leitura: {item.readTime}
                  </p>
                  <h3 className="font-extrabold text-lg text-white leading-snug group-hover:text-[#ffd700] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs text-[#ffd700] font-bold uppercase">
                <span>Ler Matéria</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: OUTROS ARTISTAS SHOWCASE */}
      <section className="bg-[#101119] py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-800">
            <div>
              <div className="flex items-center gap-2 text-[#ffd700] text-xs font-extrabold uppercase tracking-wider mb-1">
                <Mic2 className="w-4 h-4" />
                <span>Vozes da Periferia</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                Outros <span className="text-[#ffd700]">Artistas</span>
              </h2>
            </div>

            <button
              onClick={() => { setActivePage('other-artists'); window.scrollTo({ top: 0 }); }}
              className="flex items-center gap-2 text-sm text-[#ffd700] font-extrabold uppercase hover:underline"
            >
              <span>Ver Todos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherArtists.slice(0, 3).map((artist) => (
              <div 
                key={artist.id}
                className="bg-[#151622] border border-gray-800 p-4 rounded-2xl flex items-center gap-4 hover:border-[#ffd700]/40 transition-colors"
              >
                <img src={artist.coverUrl} alt={artist.artistName} className="w-16 h-16 rounded-xl object-cover border border-gray-700" />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] bg-[#ffd700]/10 text-[#ffd700] font-bold px-1.5 py-0.5 rounded">
                    {artist.cityState}
                  </span>
                  <h4 className="font-bold text-base text-white truncate mt-1">
                    {artist.artistName}
                  </h4>
                  <p className="text-xs text-gray-400 truncate">
                    Single: <span className="text-gray-200">{artist.songTitle}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODALS */}
      {selectedBeatForLicense && (
        <BeatLicenseModal 
          beat={selectedBeatForLicense} 
          onClose={() => setSelectedBeatForLicense(null)} 
        />
      )}

      {selectedTrackForLyric && (
        <LyricModal 
          track={selectedTrackForLyric} 
          onClose={() => setSelectedTrackForLyric(null)} 
        />
      )}

    </div>
  );
};
