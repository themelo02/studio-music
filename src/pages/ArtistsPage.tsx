import React, { useState } from 'react';
import { OtherArtistTrack } from '../types';
import { useData } from '../context/DataContext';
import { useAudio } from '../context/AudioContext';
import { 
  Users, 
  Mic2, 
  Play, 
  Pause, 
  Download, 
  Send, 
  Instagram, 
  Youtube, 
  MapPin, 
  Sparkles,
  CheckCircle2,
  Disc,
  Flame
} from 'lucide-react';

export const ArtistsPage: React.FC = () => {
  const { otherArtists, addOtherArtist, incrementDownload } = useData();
  const { currentItem, isPlaying, playItem } = useAudio();

  const [activeTab, setActiveTab] = useState<'roster' | 'community'>('roster');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form State
  const [artistName, setArtistName] = useState('');
  const [songTitle, setSongTitle] = useState('');
  const [genre, setGenre] = useState('Kuduro');
  const [cityState, setCityState] = useState('');
  const [artistBio, setArtistBio] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');

  // Official Roster of Melo Music Record
  const officialRoster = [
    {
      id: 'roster-1',
      name: 'MC Ktrua',
      role: 'MC Principal & Rapper',
      styles: 'Kuduro, Trap, Hip-Hop',
      bio: 'Líder de rimas da gravadora Melo Music Record, dono dos hits "Energia do Gueto" e "Visão de Quebrada".',
      photo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
      city: 'São Paulo, SP',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
    },
    {
      id: 'roster-2',
      name: 'DJ Melo',
      role: 'DJ & Lead Producer',
      styles: 'Amapiano, Kuduro, Afro House, Trap',
      bio: 'Fundador do selo Som do Gueto e gênio dos ritmos urbanos contemporâneos.',
      photo: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
      city: 'São Paulo, SP',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
    },
    {
      id: 'roster-3',
      name: 'Bia Flow',
      role: 'Vocalista R&B & Kizomba',
      styles: 'Kizomba, Tarrachinha, R&B',
      bio: 'Voz marcante responsável pelas composições românticas e Kizombas envolventes do selo.',
      photo: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
      city: 'Salvador, BA',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
    },
    {
      id: 'roster-4',
      name: 'Mestre Kalunga',
      role: 'Percursionista & Cantor',
      styles: 'Semba, Afrobeats',
      bio: 'Guardião da tradição e do ritmo percussivo que alimenta o Semba moderno na Melo Record.',
      photo: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
      city: 'Luanda / Brasil',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
    }
  ];

  const handleDownloadTrack = (item: OtherArtistTrack) => {
    incrementDownload('other_artist', item.id);
    const link = document.createElement('a');
    link.href = item.audioUrl;
    link.download = `${item.songTitle} - ${item.artistName} (Som do Gueto).mp3`;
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
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1a1b26] p-8 rounded-3xl border-2 border-[#ffd700]/30 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-3">
            <Users className="w-4 h-4" />
            <span>Cast Oficial & Divulgação de Talentos</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight font-['Montserrat']">
            Nossos <span className="text-[#ffd700]">Artistas</span>
          </h1>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            Conheça o time oficial de MCs, produtores e cantores da Melo Music Record e explore as novas vozes da cena independente em Kuduro, Kizomba, Semba, Amapiano e Trap.
          </p>
        </div>

        <button
          onClick={() => setShowSubmitModal(true)}
          className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#ffd700] to-[#f59e0b] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:scale-105 transition-transform shadow-lg shadow-[#ffd700]/20"
        >
          <Send className="w-4 h-4" />
          <span>Enviar Música para Divulgação</span>
        </button>
      </div>

      {/* Tabs Filter */}
      <div className="flex items-center gap-3 border-b border-gray-800 pb-2">
        <button
          onClick={() => setActiveTab('roster')}
          className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all flex items-center gap-2 ${
            activeTab === 'roster'
              ? 'bg-[#ffd700] text-black shadow-lg shadow-[#ffd700]/15'
              : 'bg-[#12131c] text-gray-400 hover:text-white border border-gray-800'
          }`}
        >
          <Disc className="w-4 h-4" />
          <span>Cast Oficial Melo Record ({officialRoster.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('community')}
          className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all flex items-center gap-2 ${
            activeTab === 'community'
              ? 'bg-[#ffd700] text-black shadow-lg shadow-[#ffd700]/15'
              : 'bg-[#12131c] text-gray-400 hover:text-white border border-gray-800'
          }`}
        >
          <Mic2 className="w-4 h-4" />
          <span>Outros Artistas / Divulgação ({otherArtists.length})</span>
        </button>
      </div>

      {/* TAB 1: OFFICIAL ROSTER */}
      {activeTab === 'roster' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {officialRoster.map((artist) => (
            <div 
              key={artist.id}
              className="bg-[#141520] border border-gray-800 hover:border-[#ffd700]/50 p-5 rounded-2xl shadow-xl flex flex-col justify-between group transition-all hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-gray-900 border border-gray-800">
                  <img src={artist.photo} alt={artist.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-2 left-2 bg-[#ffd700] text-black text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
                    Melo Record
                  </span>
                </div>

                <span className="text-[10px] text-[#ffd700] font-mono font-bold uppercase block mb-1">
                  {artist.role}
                </span>
                <h3 className="font-black text-xl text-white">
                  {artist.name}
                </h3>

                <p className="text-xs text-gray-400 mt-2 line-clamp-3 leading-relaxed">
                  {artist.bio}
                </p>

                <div className="mt-3 inline-block px-2.5 py-1 bg-[#181924] rounded-lg border border-gray-800 text-[10px] text-gray-300 font-mono">
                  ✨ Estilos: {artist.styles}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-800 flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#ffd700]" />
                  {artist.city}
                </span>

                <div className="flex items-center gap-2">
                  <a href={artist.instagram} target="_blank" rel="noreferrer" className="hover:text-[#ffd700]">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href={artist.youtube} target="_blank" rel="noreferrer" className="hover:text-[#ffd700]">
                    <Youtube className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* TAB 2: COMMUNITY & INDEPENDENT ARTISTS */}
      {activeTab === 'community' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherArtists.map((artist) => {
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
                        {artist.songTitle} ({artist.genre})
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4 bg-[#181924] p-2.5 rounded-lg border border-gray-800">
                    {artist.artistBio}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-800 flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-mono">
                    {artist.downloadsCount} downloads
                  </span>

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
      )}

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
                    placeholder="Ex: Ritmo de Kuduro"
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
                      placeholder="Ex: Luanda / SP"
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
                      <option value="Kuduro">Kuduro</option>
                      <option value="Kizomba">Kizomba</option>
                      <option value="Semba">Semba</option>
                      <option value="Tarrachinha">Tarrachinha</option>
                      <option value="Afro House">Afro House</option>
                      <option value="Afrobeats">Afrobeats</option>
                      <option value="Amapiano">Amapiano</option>
                      <option value="Trap">Trap</option>
                      <option value="Hip-Hop / Rap">Hip-Hop / Rap</option>
                      <option value="R&B">R&B</option>
                    </select>
                  </div>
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
                  Sua música foi enviada e em breve aparecerá no catálogo da Som do Gueto.
                </p>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
