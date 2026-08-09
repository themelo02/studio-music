import React, { useState } from 'react';
import { OtherArtistTrack } from '../types';
import { useData } from '../context/DataContext';
import { useAudio } from '../context/AudioContext';
import { 
  Mic2, 
  Search, 
  Play, 
  Pause, 
  Download, 
  Send, 
  Instagram, 
  Youtube, 
  CheckCircle2, 
  Sparkles,
  MapPin
} from 'lucide-react';

export const OtherArtistsPage: React.FC = () => {
  const { otherArtists, addOtherArtist, incrementDownload } = useData();
  const { currentItem, isPlaying, playItem } = useAudio();

  const [searchTerm, setSearchTerm] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form State
  const [artistName, setArtistName] = useState('');
  const [songTitle, setSongTitle] = useState('');
  const [genre, setGenre] = useState('Trap');
  const [cityState, setCityState] = useState('');
  const [artistBio, setArtistBio] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');

  const filteredArtists = otherArtists.filter((a) => {
    return a.artistName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           a.songTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
           a.cityState.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleDownloadTrack = (item: OtherArtistTrack) => {
    incrementDownload('other_artist', item.id);
    const link = document.createElement('a');
    link.href = item.audioUrl;
    link.download = `${item.songTitle} - ${item.artistName} (Som do Gueto Divulgação).mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmitTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artistName || !songTitle) return;

    addOtherArtist({
      artistName,
      songTitle,
      genre,
      cityState: cityState || 'Brasil',
      artistBio: artistBio || 'Novo talento da cena independente.',
      coverUrl: coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
      audioUrl: audioUrl || 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3',
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowSubmitModal(false);
      // Reset form
      setArtistName('');
      setSongTitle('');
      setCityState('');
      setArtistBio('');
      setAudioUrl('');
      setCoverUrl('');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-['Outfit'] space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1a1b26] p-8 rounded-3xl border border-[#ffd700]/30 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-3">
            <Mic2 className="w-4 h-4" />
            <span>Vozes da Periferia & Cena Independente</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight font-['Montserrat']">
            Outros <span className="text-[#ffd700]">Artistas</span>
          </h1>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            Espaço dedicado à divulgação gratuita de MCs, cantores e coletivos independentes de todo o Brasil. Fortalecendo a cena do gueto.
          </p>
        </div>

        <button
          onClick={() => setShowSubmitModal(true)}
          className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#ffd700] to-[#f59e0b] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:scale-105 transition-transform shadow-lg shadow-[#ffd700]/20"
        >
          <Send className="w-4 h-4" />
          <span>Enviar Sua Música para Divulgação</span>
        </button>
      </div>

      {/* Search Toolbar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar por artista, música ou cidade..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[#12131c] border border-gray-800 focus:border-[#ffd700] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white outline-none"
        />
      </div>

      {/* Artist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArtists.map((artist) => {
          const isThisPlaying = currentItem?.id === artist.id && isPlaying;
          return (
            <div 
              key={artist.id}
              className="bg-[#141520] border border-gray-800 hover:border-[#ffd700]/40 p-5 rounded-2xl shadow-xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-900 border border-gray-800">
                    <img src={artist.coverUrl} alt={artist.artistName} className="w-full h-full object-cover" />
                    <button
                      onClick={() => playItem({
                        id: artist.id,
                        title: artist.songTitle,
                        artistOrProducer: artist.artistName,
                        coverUrl: artist.coverUrl,
                        audioUrl: artist.audioUrl,
                        type: 'other_artist',
                      })}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/20"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#ffd700] text-black flex items-center justify-center">
                        {isThisPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
                      </div>
                    </button>
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] bg-[#ffd700]/10 text-[#ffd700] font-extrabold px-2 py-0.5 rounded border border-[#ffd700]/30 uppercase flex items-center gap-1 w-fit">
                      <MapPin className="w-3 h-3" />
                      {artist.cityState}
                    </span>
                    <h3 className="font-extrabold text-lg text-white truncate mt-1">
                      {artist.artistName}
                    </h3>
                    <p className="text-xs text-[#ffd700] font-bold truncate">
                      {artist.songTitle}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-1 font-mono">
                      {artist.downloadsCount} downloads
                    </p>
                  </div>
                </div>

                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4 bg-[#181924] p-2.5 rounded-lg border border-gray-800/80">
                  {artist.artistBio}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-400">
                  {artist.instagramUrl && (
                    <a href={artist.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-[#ffd700]">
                      <Instagram className="w-4 h-4" />
                    </a>
                  )}
                  {artist.youtubeUrl && (
                    <a href={artist.youtubeUrl} target="_blank" rel="noreferrer" className="hover:text-[#ffd700]">
                      <Youtube className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <button
                  onClick={() => handleDownloadTrack(artist)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#ffd700]/15 hover:bg-[#ffd700]/25 text-[#ffd700] border border-[#ffd700]/40 font-bold text-xs uppercase"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Baixar MP3</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* SUBMIT MUSIC MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#12131c] border-2 border-[#ffd700] rounded-2xl max-w-lg w-full p-6 text-white shadow-2xl relative font-['Outfit']">
            
            <button 
              onClick={() => setShowSubmitModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmitTrack} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Mic2 className="w-6 h-6 text-[#ffd700]" />
                  <h3 className="text-xl font-extrabold text-white">
                    Enviar Música para Divulgação
                  </h3>
                </div>

                <p className="text-xs text-gray-400">
                  Envie os dados da sua música para ser adicionada no catálogo Som do Gueto.
                </p>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                    Nome do Artista / MC:
                  </label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Ex: MC Leozinho SP"
                    value={artistName}
                    onChange={(e) => setArtistName(e.target.value)}
                    className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                    Título da Música:
                  </label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Ex: Visão das Quebradas"
                    value={songTitle}
                    onChange={(e) => setSongTitle(e.target.value)}
                    className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                      Cidade / Estado:
                    </label>
                    <input 
                      type="text" 
                      placeholder="Ex: São Paulo, SP"
                      value={cityState}
                      onChange={(e) => setCityState(e.target.value)}
                      className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                      Gênero Musical:
                    </label>
                    <select
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                      className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                    >
                      <option value="Trap">Trap</option>
                      <option value="Funk Consciente">Funk Consciente</option>
                      <option value="Boom Bap">Boom Bap</option>
                      <option value="Drill">Drill</option>
                      <option value="R&B / Soul">R&B / Soul</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                    Mini Biografia / Descrição:
                  </label>
                  <textarea 
                    rows={2}
                    placeholder="Conte um pouco sobre sua trajetória no rap/funk..."
                    value={artistBio}
                    onChange={(e) => setArtistBio(e.target.value)}
                    className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                    URL da Imagem de Capa (Opcional):
                  </label>
                  <input 
                    type="url" 
                    placeholder="https://..."
                    value={coverUrl}
                    onChange={(e) => setCoverUrl(e.target.value)}
                    className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#ffd700] hover:bg-[#eab308] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-[#ffd700]/10 mt-2"
                >
                  Enviar para Análise e Publicação
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-16 h-16 text-[#ffd700] mx-auto animate-bounce" />
                <h3 className="text-xl font-extrabold text-white">Música Enviada com Sucesso!</h3>
                <p className="text-xs text-gray-300">
                  Sua música foi publicada na seção Outros Artistas do Som do Gueto.
                </p>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
