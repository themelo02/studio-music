import React from 'react';
import { PageView } from '../types';
import { useAuth } from '../context/AuthContext';
import { 
  Disc, 
  Music2, 
  Sliders, 
  Radio, 
  Users, 
  Building2, 
  Newspaper, 
  Mic2, 
  X, 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  ShoppingBag,
  Info
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: PageView;
  setActivePage: (page: PageView, genre?: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  activePage,
  setActivePage,
}) => {
  const { isAdminAuthenticated, logout } = useAuth();

  const menuItems: { id: PageView; label: string; badge?: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'home', label: 'INÍCIO', icon: <Disc className="w-5 h-5 text-[#ffd700]" />, desc: 'Página inicial e destaques do Som do Gueto' },
    { id: 'musics', label: 'MÚSICAS', badge: 'Todos os Estilos', icon: <Music2 className="w-5 h-5 text-[#ffd700]" />, desc: 'Músicas cantadas e instrumentais do catálogo' },
    { id: 'instrumentals', label: 'INSTRUMENTAIS', badge: 'Beats & Stems', icon: <Sliders className="w-5 h-5 text-[#ffd700]" />, desc: 'Bases musicais para gravação e licenças' },
    { id: 'beat-store', label: 'LOJA DE BEATS', badge: 'Licenciamento', icon: <Radio className="w-5 h-5 text-[#ffd700]" />, desc: 'Compre direitos autorais e arquivos WAV' },
    { id: 'artists', label: 'ARTISTA', icon: <Users className="w-5 h-5 text-[#ffd700]" />, desc: 'Cast oficial de MCs e produtores Melo Record' },
    { id: 'producer', label: 'PRODUTORA', icon: <Building2 className="w-5 h-5 text-[#ffd700]" />, desc: 'Estúdio de gravação, mixagem e orçamentos' },
    { id: 'other-artists', label: 'OUTROS ARTISTAS', badge: 'Divulgação', icon: <Mic2 className="w-5 h-5 text-[#ffd700]" />, desc: 'Artistas independentes da comunidade' },
    { id: 'news', label: 'NOTÍCIAS', icon: <Newspaper className="w-5 h-5 text-[#ffd700]" />, desc: 'Blog musical, lançamentos e bastidores' },
  ];

  const genres = [
    'Kuduro', 'Kizomba', 'Semba', 'Tarrachinha', 'Afro House', 
    'Afrobeats', 'Amapiano', 'Trap', 'Hip-Hop / Rap', 'R&B'
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex font-['Outfit'] animate-fadeIn">
      {/* Dark Overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      {/* Sidebar Panel */}
      <div className="relative w-full max-w-sm bg-[#0f1016] border-r border-[#ffd700]/30 h-full flex flex-col justify-between p-6 z-10 shadow-2xl overflow-y-auto scrollbar-none">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ffd700] to-[#b8860b] p-0.5 shadow-md shadow-[#ffd700]/10">
                <div className="w-full h-full bg-[#111218] rounded-[10px] flex items-center justify-center">
                  <Disc className="w-6 h-6 text-[#ffd700] animate-spin-slow" />
                </div>
              </div>
              <div>
                <h2 className="font-black text-lg text-white uppercase font-['Montserrat']">
                  MELO <span className="text-[#ffd700]">MUSIC</span>
                </h2>
                <p className="text-[10px] text-gray-400 font-bold uppercase">
                  Navegação Principal
                </p>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="p-2 rounded-xl bg-[#181924] text-gray-400 hover:text-white border border-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Buttons List */}
          <div className="space-y-2">
            {menuItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    onClose();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full flex items-start gap-3 p-3 rounded-2xl text-left transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#ffd700]/25 to-[#ffd700]/10 border border-[#ffd700]/50 shadow-lg shadow-[#ffd700]/10 text-white'
                      : 'bg-[#141520] hover:bg-[#1a1b2a] border border-gray-800 text-gray-300'
                  }`}
                >
                  <div className="mt-0.5">{item.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-black uppercase tracking-wider ${isActive ? 'text-[#ffd700]' : 'text-white'}`}>
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="text-[9px] bg-[#ffd700]/15 text-[#ffd700] border border-[#ffd700]/30 font-bold px-1.5 py-0.2 rounded uppercase">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 truncate mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Styles Quick Links */}
          <div className="mt-6 pt-4 border-t border-gray-800">
            <p className="text-[10px] font-black text-[#ffd700] uppercase tracking-widest mb-2.5 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#ffd700]" />
              Estilos & Ritmos no Catálogo
            </p>
            <div className="flex flex-wrap gap-1.5">
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    setActivePage('musics', g);
                    onClose();
                    window.scrollTo({ top: 0 });
                  }}
                  className="text-[10px] bg-[#161722] hover:bg-[#ffd700] hover:text-black text-gray-300 border border-gray-800 hover:border-[#ffd700] font-bold px-2.5 py-1 rounded-lg uppercase transition-all"
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Info inside Sidebar */}
        <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between text-xs text-gray-500 font-mono">
          <span>Melo Music Record © 2026</span>
          <span className="flex items-center gap-1 text-[#ffd700]">
            <Sparkles className="w-3 h-3" />
            Som do Gueto
          </span>
        </div>

      </div>
    </div>
  );
};
