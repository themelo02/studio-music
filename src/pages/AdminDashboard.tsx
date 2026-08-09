import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { PageView } from '../types';
import { 
  ShieldCheck, 
  Upload, 
  Plus, 
  Trash2, 
  Disc, 
  Radio, 
  Newspaper, 
  Mic2, 
  TrendingUp, 
  DollarSign, 
  Download, 
  Sparkles,
  CheckCircle2,
  ListFilter,
  Settings,
  Lock,
  Key,
  Phone,
  Mail,
  MapPin,
  Globe,
  Database,
  Save,
  Check
} from 'lucide-react';

interface AdminDashboardProps {
  setActivePage: (page: PageView) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ setActivePage }) => {
  const { adminUser, updateAdminPassword } = useAuth();
  const { 
    tracks, 
    beats, 
    news, 
    otherArtists, 
    siteSettings,
    stats, 
    addTrack, 
    deleteTrack, 
    addBeat, 
    deleteBeat, 
    addNews, 
    deleteNews, 
    addOtherArtist, 
    deleteOtherArtist,
    updateSiteSettings,
    resetToDefaults
  } = useData();

  const [activeTab, setActiveTab] = useState<'tracks' | 'beats' | 'news' | 'other' | 'manage' | 'settings'>('tracks');
  const [successMessage, setSuccessMessage] = useState('');

  // Track Form
  const [trackTitle, setTrackTitle] = useState('');
  const [trackArtist, setTrackArtist] = useState('MC Ktrua & DJ Melo');
  const [trackGenre, setTrackGenre] = useState('Trap');
  const [trackCoverUrl, setTrackCoverUrl] = useState('');
  const [trackAudioUrl, setTrackAudioUrl] = useState('');
  const [trackDesc, setTrackDesc] = useState('');
  const [trackLyrics, setTrackLyrics] = useState('');

  // Beat Form
  const [beatTitle, setBeatTitle] = useState('');
  const [beatProducer, setBeatProducer] = useState('Melo Beats');
  const [beatGenre, setBeatGenre] = useState('Trap');
  const [beatBpm, setBeatBpm] = useState(140);
  const [beatKey, setBeatKey] = useState('C# Menor');
  const [beatMp3Price, setBeatMp3Price] = useState(99);
  const [beatWavPrice, setBeatWavPrice] = useState(189);
  const [beatCoverUrl, setBeatCoverUrl] = useState('');
  const [beatAudioUrl, setBeatAudioUrl] = useState('');
  const [beatTags, setBeatTags] = useState('Dark, Trap, 808');

  // News Form
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState<'Lançamentos' | 'Entrevistas' | 'Produção Musical' | 'Cultura do Gueto' | 'Eventos'>('Lançamentos');
  const [newsExcerpt, setNewsExcerpt] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsCoverUrl, setNewsCoverUrl] = useState('');

  // Other Artist Form
  const [artistName, setArtistName] = useState('');
  const [artistSongTitle, setArtistSongTitle] = useState('');
  const [artistGenre, setArtistGenre] = useState('Funk Consciente');
  const [artistCityState, setArtistCityState] = useState('');
  const [artistCoverUrl, setArtistCoverUrl] = useState('');
  const [artistAudioUrl, setArtistAudioUrl] = useState('');

  // Password & Settings Form
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passError, setPassError] = useState('');

  const [studioName, setStudioName] = useState(siteSettings.studioName || 'Melo Music Record');
  const [studioSlogan, setStudioSlogan] = useState(siteSettings.studioSlogan || 'Som do Gueto');
  const [phone, setPhone] = useState(siteSettings.phone || '');
  const [whatsapp, setWhatsapp] = useState(siteSettings.whatsapp || '');
  const [email, setEmail] = useState(siteSettings.email || '');
  const [address, setAddress] = useState(siteSettings.address || '');
  const [instagramUrl, setInstagramUrl] = useState(siteSettings.instagramUrl || '');
  const [youtubeUrl, setYoutubeUrl] = useState(siteSettings.youtubeUrl || '');
  const [spotifyUrl, setSpotifyUrl] = useState(siteSettings.spotifyUrl || '');
  const [bio, setBio] = useState(siteSettings.bio || '');

  useEffect(() => {
    if (siteSettings) {
      setStudioName(siteSettings.studioName || 'Melo Music Record');
      setStudioSlogan(siteSettings.studioSlogan || 'Som do Gueto');
      setPhone(siteSettings.phone || '');
      setWhatsapp(siteSettings.whatsapp || '');
      setEmail(siteSettings.email || '');
      setAddress(siteSettings.address || '');
      setInstagramUrl(siteSettings.instagramUrl || '');
      setYoutubeUrl(siteSettings.youtubeUrl || '');
      setSpotifyUrl(siteSettings.spotifyUrl || '');
      setBio(siteSettings.bio || '');
    }
  }, [siteSettings]);

  const triggerNotify = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // Handlers
  const handleAddTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackTitle) return;
    await addTrack({
      title: trackTitle,
      artist: trackArtist,
      genre: trackGenre,
      coverUrl: trackCoverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
      audioUrl: trackAudioUrl || 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3',
      duration: '03:30',
      releaseDate: new Date().toISOString().split('T')[0],
      lyrics: trackLyrics,
      freeDownload: true,
      description: trackDesc,
    });
    setTrackTitle('');
    setTrackDesc('');
    setTrackLyrics('');
    triggerNotify('Nova música salva no Firebase Firestore com sucesso!');
  };

  const handleAddBeat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!beatTitle) return;
    await addBeat({
      title: beatTitle,
      producer: beatProducer,
      genre: beatGenre,
      bpm: Number(beatBpm),
      musicalKey: beatKey,
      coverUrl: beatCoverUrl || 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
      audioUrl: beatAudioUrl || 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a7315b.mp3?filename=hip-hop-rock-beat-11118.mp3',
      mp3Price: Number(beatMp3Price),
      wavPrice: Number(beatWavPrice),
      stemsPrice: Number(beatWavPrice) * 1.8,
      exclusivePrice: Number(beatWavPrice) * 4.5,
      tags: beatTags.split(',').map((t) => t.trim()),
      duration: '02:50',
    });
    setBeatTitle('');
    triggerNotify('Novo Beat salvo no Firebase Firestore com sucesso!');
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle) return;
    await addNews({
      title: newsTitle,
      category: newsCategory,
      excerpt: newsExcerpt,
      content: newsContent,
      coverUrl: newsCoverUrl || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
      author: adminUser?.name || 'Redação Som do Gueto',
      publishedAt: new Date().toISOString().split('T')[0],
      readTime: '3 min',
    });
    setNewsTitle('');
    setNewsExcerpt('');
    setNewsContent('');
    triggerNotify('Notícia salva no Firebase Firestore!');
  };

  const handleAddOtherArtist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artistName) return;
    await addOtherArtist({
      artistName,
      songTitle: artistSongTitle,
      genre: artistGenre,
      cityState: artistCityState || 'São Paulo, SP',
      artistBio: 'Artista em destaque pela curadoria da Melo Music Record.',
      coverUrl: artistCoverUrl || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop',
      audioUrl: artistAudioUrl || 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=trap-future-bass-royalty-free-music-10871.mp3',
    });
    setArtistName('');
    setArtistSongTitle('');
    triggerNotify('Música de outro artista salva no Firebase Firestore!');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');

    if (newPass.length < 4) {
      setPassError('A nova palavra-passe deve ter pelo menos 4 caracteres.');
      return;
    }
    if (newPass !== confirmPass) {
      setPassError('A nova palavra-passe e a confirmação não coincidem.');
      return;
    }

    await updateAdminPassword(newPass);
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
    triggerNotify('Palavra-passe alterada e atualizada no Firebase Firestore com sucesso!');
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSiteSettings({
      studioName,
      studioSlogan,
      phone,
      whatsapp,
      email,
      address,
      instagramUrl,
      youtubeUrl,
      spotifyUrl,
      bio,
    });
    triggerNotify('Configurações da produtora salvas no Firebase Firestore!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-['Outfit'] space-y-8">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1e1a2b] p-8 rounded-3xl border-2 border-[#ffd700]/40 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Painel de Controle Restrito • Firebase Connected</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight font-['Montserrat']">
            Dashboard do <span className="text-[#ffd700]">Administrador</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Logado como: <span className="text-white font-bold">{adminUser?.name || 'Melo Admin'}</span> ({adminUser?.role})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('settings')}
            className="px-4 py-2 rounded-xl bg-[#ffd700] hover:bg-[#eab308] text-black text-xs font-extrabold uppercase transition-colors flex items-center gap-1.5 shadow-md"
          >
            <Settings className="w-4 h-4" />
            <span>Configurações & Senha</span>
          </button>
        </div>
      </div>

      {successMessage && (
        <div className="p-4 bg-green-500/20 border-2 border-green-500/50 rounded-2xl text-green-300 font-bold text-sm flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Stats Cards Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-[#12131c] border border-gray-800 p-4 rounded-2xl">
          <p className="text-xs text-gray-400 uppercase font-bold">Músicas Melo</p>
          <p className="text-2xl font-extrabold text-[#ffd700] mt-1">{stats.totalTracks}</p>
        </div>
        <div className="bg-[#12131c] border border-gray-800 p-4 rounded-2xl">
          <p className="text-xs text-gray-400 uppercase font-bold">Beats na Loja</p>
          <p className="text-2xl font-extrabold text-white mt-1">{stats.totalBeats}</p>
        </div>
        <div className="bg-[#12131c] border border-gray-800 p-4 rounded-2xl">
          <p className="text-xs text-gray-400 uppercase font-bold">Notícias Postadas</p>
          <p className="text-2xl font-extrabold text-[#ffd700] mt-1">{stats.totalNews}</p>
        </div>
        <div className="bg-[#12131c] border border-gray-800 p-4 rounded-2xl">
          <p className="text-xs text-gray-400 uppercase font-bold">Total Downloads</p>
          <p className="text-2xl font-extrabold text-white mt-1">{stats.totalDownloads.toLocaleString()}</p>
        </div>
        <div className="bg-[#12131c] border border-gray-800 p-4 rounded-2xl col-span-2 lg:col-span-1">
          <p className="text-xs text-gray-400 uppercase font-bold">Base de Dados</p>
          <p className="text-xs font-extrabold text-green-400 mt-1 flex items-center gap-1">
            <Database className="w-3.5 h-3.5" />
            <span>Firebase Ativo</span>
          </p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-gray-800 scrollbar-none">
        {[
          { id: 'tracks', label: '+ Upload Música Melo', icon: <Disc className="w-4 h-4" /> },
          { id: 'beats', label: '+ Adicionar Beat', icon: <Radio className="w-4 h-4" /> },
          { id: 'news', label: '+ Postar Notícia', icon: <Newspaper className="w-4 h-4" /> },
          { id: 'other', label: '+ Outro Artista', icon: <Mic2 className="w-4 h-4" /> },
          { id: 'manage', label: 'Gerenciar Conteúdos', icon: <ListFilter className="w-4 h-4" /> },
          { id: 'settings', label: '⚙️ Configurações & Senha', icon: <Settings className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold uppercase transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#ffd700] text-black shadow-lg shadow-[#ffd700]/15'
                : 'bg-[#12131c] text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: UPLOAD MUSIC FORM */}
      {activeTab === 'tracks' && (
        <form onSubmit={handleAddTrack} className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl space-y-4">
          <h3 className="text-lg font-extrabold text-white uppercase tracking-wider flex items-center gap-2 font-['Montserrat']">
            <Upload className="w-5 h-5 text-[#ffd700]" />
            Upload de Nova Música (Salva no Firebase)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Título da Faixa:</label>
              <input type="text" required placeholder="Ex: Energia do Gueto" value={trackTitle} onChange={(e) => setTrackTitle(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Artista / MCs:</label>
              <input type="text" required value={trackArtist} onChange={(e) => setTrackArtist(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Gênero:</label>
              <select value={trackGenre} onChange={(e) => setTrackGenre(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]">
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
                <option value="Boom Bap">Boom Bap</option>
                <option value="Drill">Drill</option>
                <option value="Funk Consciente">Funk Consciente</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">URL Capa (Imagem Link):</label>
              <input type="url" placeholder="https://..." value={trackCoverUrl} onChange={(e) => setTrackCoverUrl(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-xs text-white outline-none focus:border-[#ffd700]" />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">URL Áudio (MP3 Link):</label>
              <input type="url" placeholder="https://..." value={trackAudioUrl} onChange={(e) => setTrackAudioUrl(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-xs text-white outline-none focus:border-[#ffd700]" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Letra da Música (Opcional):</label>
            <textarea rows={3} placeholder="Digite a letra..." value={trackLyrics} onChange={(e) => setTrackLyrics(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none font-mono focus:border-[#ffd700]" />
          </div>

          <button type="submit" className="px-6 py-3 bg-[#ffd700] hover:bg-[#eab308] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2">
            <Save className="w-4 h-4" />
            <span>Publicar Música no Firebase</span>
          </button>
        </form>
      )}

      {/* TAB 2: ADD BEAT FORM */}
      {activeTab === 'beats' && (
        <form onSubmit={handleAddBeat} className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl space-y-4">
          <h3 className="text-lg font-extrabold text-white uppercase tracking-wider flex items-center gap-2 font-['Montserrat']">
            <Radio className="w-5 h-5 text-[#ffd700]" />
            Adicionar Novo Instrumental à Loja (Firebase)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Nome do Beat:</label>
              <input type="text" required placeholder="Ex: Subúrbio Gold" value={beatTitle} onChange={(e) => setBeatTitle(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Produtor:</label>
              <input type="text" required value={beatProducer} onChange={(e) => setBeatProducer(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Gênero:</label>
              <select value={beatGenre} onChange={(e) => setBeatGenre(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]">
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
                <option value="Boom Bap">Boom Bap</option>
                <option value="Drill">Drill</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">BPM:</label>
              <input type="number" required value={beatBpm} onChange={(e) => setBeatBpm(Number(e.target.value))} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Tom Musical:</label>
              <input type="text" required value={beatKey} onChange={(e) => setBeatKey(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Preço MP3 (R$):</label>
              <input type="number" required value={beatMp3Price} onChange={(e) => setBeatMp3Price(Number(e.target.value))} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">URL Capa Beat (Imagem):</label>
              <input type="url" placeholder="https://..." value={beatCoverUrl} onChange={(e) => setBeatCoverUrl(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-xs text-white outline-none focus:border-[#ffd700]" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">URL Áudio Demo (MP3):</label>
              <input type="url" placeholder="https://..." value={beatAudioUrl} onChange={(e) => setBeatAudioUrl(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-xs text-white outline-none focus:border-[#ffd700]" />
            </div>
          </div>

          <button type="submit" className="px-6 py-3 bg-[#ffd700] hover:bg-[#eab308] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2">
            <Save className="w-4 h-4" />
            <span>Adicionar Beat na Loja Firebase</span>
          </button>
        </form>
      )}

      {/* TAB 3: POST NEWS FORM */}
      {activeTab === 'news' && (
        <form onSubmit={handleAddNews} className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl space-y-4">
          <h3 className="text-lg font-extrabold text-white uppercase tracking-wider flex items-center gap-2 font-['Montserrat']">
            <Newspaper className="w-5 h-5 text-[#ffd700]" />
            Publicar Matéria no Jornal Som do Gueto
          </h3>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Título da Notícia:</label>
            <input type="text" required placeholder="Ex: Lançamento do novo EP" value={newsTitle} onChange={(e) => setNewsTitle(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Resumo (Excerpt):</label>
            <input type="text" required placeholder="Breve introdução da matéria..." value={newsExcerpt} onChange={(e) => setNewsExcerpt(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Conteúdo da Notícia:</label>
            <textarea rows={5} required placeholder="Escreva a matéria completa..." value={newsContent} onChange={(e) => setNewsContent(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
          </div>

          <button type="submit" className="px-6 py-3 bg-[#ffd700] hover:bg-[#eab308] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2">
            <Save className="w-4 h-4" />
            <span>Publicar Notícia no Firebase</span>
          </button>
        </form>
      )}

      {/* TAB 4: OTHER ARTIST FORM */}
      {activeTab === 'other' && (
        <form onSubmit={handleAddOtherArtist} className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl space-y-4">
          <h3 className="text-lg font-extrabold text-white uppercase tracking-wider flex items-center gap-2 font-['Montserrat']">
            <Mic2 className="w-5 h-5 text-[#ffd700]" />
            Adicionar Músicas de Outros Cantores
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Nome do Cantor:</label>
              <input type="text" required placeholder="Ex: MC Pedrinho ZN" value={artistName} onChange={(e) => setArtistName(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Título da Música:</label>
              <input type="text" required placeholder="Ex: Fé e Foco" value={artistSongTitle} onChange={(e) => setArtistSongTitle(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>
          </div>

          <button type="submit" className="px-6 py-3 bg-[#ffd700] hover:bg-[#eab308] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2">
            <Save className="w-4 h-4" />
            <span>Adicionar Cantor no Firebase</span>
          </button>
        </form>
      )}

      {/* TAB 5: CONTENT MANAGEMENT TABLE */}
      {activeTab === 'manage' && (
        <div className="space-y-6">
          <div className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl">
            <h4 className="text-base font-extrabold text-[#ffd700] uppercase mb-4 flex items-center gap-2">
              <Disc className="w-5 h-5 text-[#ffd700]" />
              <span>Músicas da Melo Record ({tracks.length}) — Firebase Firestore</span>
            </h4>
            <div className="space-y-2">
              {tracks.map((t) => (
                <div key={t.id} className="flex items-center justify-between p-3 bg-[#181924] rounded-xl text-xs border border-gray-800 hover:border-gray-700">
                  <div className="truncate pr-4">
                    <span className="font-bold text-white">{t.title}</span> — <span className="text-gray-400">{t.artist}</span>
                    <span className="ml-2 text-[10px] bg-[#ffd700]/10 text-[#ffd700] px-2 py-0.5 rounded font-bold uppercase">{t.genre}</span>
                  </div>
                  <button onClick={() => deleteTrack(t.id)} className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Excluir do Firebase">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl">
            <h4 className="text-base font-extrabold text-[#ffd700] uppercase mb-4 flex items-center gap-2">
              <Radio className="w-5 h-5 text-[#ffd700]" />
              <span>Beats da Loja ({beats.length}) — Firebase Firestore</span>
            </h4>
            <div className="space-y-2">
              {beats.map((b) => (
                <div key={b.id} className="flex items-center justify-between p-3 bg-[#181924] rounded-xl text-xs border border-gray-800 hover:border-gray-700">
                  <div className="truncate pr-4">
                    <span className="font-bold text-white">{b.title}</span> — <span className="text-gray-400">R$ {b.mp3Price.toFixed(2)}</span>
                    <span className="ml-2 text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded font-bold uppercase">{b.genre}</span>
                  </div>
                  <button onClick={() => deleteBeat(b.id)} className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Excluir do Firebase">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl">
            <h4 className="text-base font-extrabold text-[#ffd700] uppercase mb-4 flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-[#ffd700]" />
              <span>Notícias ({news.length}) — Firebase Firestore</span>
            </h4>
            <div className="space-y-2">
              {news.map((n) => (
                <div key={n.id} className="flex items-center justify-between p-3 bg-[#181924] rounded-xl text-xs border border-gray-800 hover:border-gray-700">
                  <div className="truncate pr-4">
                    <span className="font-bold text-white">{n.title}</span>
                  </div>
                  <button onClick={() => deleteNews(n.id)} className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Excluir do Firebase">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl">
            <h4 className="text-base font-extrabold text-[#ffd700] uppercase mb-4 flex items-center gap-2">
              <Mic2 className="w-5 h-5 text-[#ffd700]" />
              <span>Outros Artistas ({otherArtists.length}) — Firebase Firestore</span>
            </h4>
            <div className="space-y-2">
              {otherArtists.map((a) => (
                <div key={a.id} className="flex items-center justify-between p-3 bg-[#181924] rounded-xl text-xs border border-gray-800 hover:border-gray-700">
                  <div className="truncate pr-4">
                    <span className="font-bold text-white">{a.artistName}</span> — <span className="text-gray-400">{a.songTitle}</span>
                  </div>
                  <button onClick={() => deleteOtherArtist(a.id)} className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors" title="Excluir do Firebase">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: SETTINGS & PASSWORD CONFIGURATION */}
      {activeTab === 'settings' && (
        <div className="space-y-8">
          
          {/* Section 1: Change Password */}
          <form onSubmit={handleChangePassword} className="bg-[#12131c] border-2 border-[#ffd700]/30 p-6 sm:p-8 rounded-3xl space-y-6">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2 font-['Montserrat']">
                <Lock className="w-6 h-6 text-[#ffd700]" />
                <span>Alterar Palavra-Passe (Senha de Acesso)</span>
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                A nova palavra-passe será salva e criptografada com segurança na sua base de dados Firebase Firestore.
              </p>
            </div>

            {passError && (
              <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 font-bold">
                ⚠️ {passError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1.5">
                  Nova Palavra-Passe (Senha):
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="password" 
                    required
                    placeholder="Digite a nova senha"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full bg-[#181924] border border-gray-700 focus:border-[#ffd700] rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase mb-1.5">
                  Confirmar Nova Palavra-Passe:
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="password" 
                    required
                    placeholder="Repita a nova senha"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    className="w-full bg-[#181924] border border-gray-700 focus:border-[#ffd700] rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3.5 bg-gradient-to-r from-[#ffd700] to-[#d97706] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:scale-105 transition-transform shadow-lg shadow-[#ffd700]/20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Salvar Nova Palavra-Passe no Firebase</span>
            </button>
          </form>

          {/* Section 2: Studio Information & Contacts */}
          <form onSubmit={handleSaveSettings} className="bg-[#12131c] border border-gray-800 p-6 sm:p-8 rounded-3xl space-y-6">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-2 font-['Montserrat']">
                <Settings className="w-6 h-6 text-[#ffd700]" />
                <span>Informações Gerais & Contatos do Estúdio</span>
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Altere aqui os dados visíveis no rodapé, páginas de contato e sobre o estúdio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Nome da Produtora:</label>
                <input type="text" value={studioName} onChange={(e) => setStudioName(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ffd700]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Slogan / Subtítulo:</label>
                <input type="text" value={studioSlogan} onChange={(e) => setStudioSlogan(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ffd700]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Telefone Principal:</label>
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ffd700]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">WhatsApp para Atendimento:</label>
                <input type="text" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ffd700]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">E-mail Oficial:</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ffd700]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Endereço do Estúdio:</label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ffd700]" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Instagram URL:</label>
                <input type="url" value={instagramUrl} onChange={(e) => setInstagramUrl(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#ffd700]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">YouTube URL:</label>
                <input type="url" value={youtubeUrl} onChange={(e) => setYoutubeUrl(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#ffd700]" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Spotify URL:</label>
                <input type="url" value={spotifyUrl} onChange={(e) => setSpotifyUrl(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#ffd700]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Biografia / Apresentação do Estúdio:</label>
              <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="w-full bg-[#181924] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white outline-none focus:border-[#ffd700]" />
            </div>

            <button
              type="submit"
              className="px-6 py-3.5 bg-[#ffd700] hover:bg-[#eab308] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Salvar Configurações no Firebase</span>
            </button>
          </form>

          {/* Section 3: Firebase Database Maintenance */}
          <div className="bg-[#12131c] border border-gray-800 p-6 rounded-3xl space-y-4">
            <h3 className="text-lg font-extrabold text-white uppercase tracking-wider flex items-center gap-2 font-['Montserrat']">
              <Database className="w-5 h-5 text-green-400" />
              <span>Banco de Dados Firebase Firestore</span>
            </h3>
            <p className="text-xs text-gray-400">
              Todas as faixas, instrumentais, links de áudio, capas, notícias e dados dos artistas estão sendo sincronizados e armazenados com segurança no Firebase Firestore.
            </p>
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-bold text-green-400 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                Conectado ao Projeto Firebase (gen-lang-client-0240613088)
              </span>
              <button
                type="button"
                onClick={async () => {
                  if (window.confirm('Deseja recarregar o banco de dados Firebase com os dados iniciais?')) {
                    await resetToDefaults();
                    triggerNotify('Dados iniciais re-semeados no Firebase com sucesso!');
                  }
                }}
                className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold uppercase rounded-xl transition-colors"
              >
                Re-semear Dados Iniciais no Firebase
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
