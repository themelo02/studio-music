import React, { useState } from 'react';
import { PageView } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from './Sidebar';
import { 
  Disc, 
  Music2, 
  Sliders, 
  Radio, 
  Newspaper, 
  ShoppingBag, 
  Menu, 
  Sparkles,
  Building2,
  Users,
  PanelLeft
} from 'lucide-react';

interface HeaderProps {
  activePage: PageView;
  setActivePage: (page: PageView, genre?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { cart, setIsCartOpen } = useCart();
  const { isAdminAuthenticated } = useAuth();

  const totalCartCount = cart.length;

  const handleNavClick = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminDotClick = () => {
    if (isAdminAuthenticated) {
      handleNavClick('admin');
    } else {
      handleNavClick('login');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0f1015]/95 backdrop-blur-md border-b border-[#ffd700]/25 shadow-2xl font-['Outfit']">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Left: Sidebar Toggle Button + Brand Logo */}
          <div className="flex items-center gap-3">
            
            {/* Sidebar Toggle Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#1a1b26] hover:bg-[#222433] border border-gray-700 hover:border-[#ffd700]/50 text-[#ffd700] transition-all duration-200 group shadow-md"
              title="Abrir Menu Lateral"
            >
              <PanelLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-black tracking-wider uppercase">
                Menu
              </span>
            </button>

            {/* Brand Logo & Slogan */}
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#ffd700] via-[#d4af37] to-[#b8860b] p-0.5 shadow-lg shadow-[#ffd700]/10 group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-[#111218] rounded-[10px] flex items-center justify-center">
                  <Disc className="w-5 h-5 sm:w-6 sm:h-6 text-[#ffd700] animate-spin-slow group-hover:rotate-180 transition-transform duration-700" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <span className="font-black text-base sm:text-xl tracking-wider text-white uppercase font-['Montserrat']">
                    MELO <span className="text-[#ffd700]">MUSIC</span>
                  </span>
                  <span className="bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-[8px] sm:text-[9px] font-black px-1.5 py-0.5 rounded tracking-widest uppercase">
                    RECORD
                  </span>
                </div>
                <p className="text-[9px] sm:text-[10px] text-gray-400 font-bold tracking-widest uppercase flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-[#ffd700]" />
                  Som do Gueto
                </p>
              </div>
            </div>

          </div>

          {/* Action Controls (Cart + Discrete Admin Green Dot) */}
          <div className="flex items-center gap-3">
            
            {/* Beat Store Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-[#1d1f2a] border border-gray-700 hover:border-[#ffd700]/50 text-gray-200 hover:text-[#ffd700] transition-all duration-200 group"
              title="Carrinho de Beats"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-[#ffd700] to-[#f59e0b] text-black font-extrabold text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0f1015] animate-pulse">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Discreet Admin Dot ("Ponto Verde") as requested:
                "O BOTÃO DO ADMINISTRADOR DEIXA APENAS COM UM PONTO VERDE PARA ESTAR DISCRETO ONDE AS PESSOAS NÃO CONSEGUEM VER QUE É A PÁGINA DO ADMINISTRADORES"
            */}
            <div className="relative group/dot flex items-center">
              <button
                onClick={handleAdminDotClick}
                className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-400 hover:scale-150 transition-all duration-300 shadow-sm shadow-emerald-500/80 animate-pulse cursor-pointer p-0 border-0 outline-none"
                aria-label="Status"
                title="Sistema On-line"
              />
            </div>

          </div>
        </div>
      </header>

      {/* Slide-over Navigation Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activePage={activePage}
        setActivePage={setActivePage}
      />
    </>
  );
};
