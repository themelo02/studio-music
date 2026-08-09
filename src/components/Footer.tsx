import React, { useState } from 'react';
import { Disc, Instagram, Youtube, Music, Send, ShieldCheck, Heart } from 'lucide-react';
import { PageView } from '../types';
import { useData } from '../context/DataContext';

interface FooterProps {
  setActivePage: (page: PageView, genre?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  const { siteSettings } = useData();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#090a0d] border-t border-gray-800/80 pt-16 pb-32 text-gray-400 font-['Outfit']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800/60">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ffd700] to-[#b8860b] p-0.5">
                <div className="w-full h-full bg-[#111218] rounded-[10px] flex items-center justify-center">
                  <Disc className="w-6 h-6 text-[#ffd700]" />
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white uppercase tracking-wider font-['Montserrat']">
                  {siteSettings?.studioName || 'MELO MUSIC RECORD'}
                </h3>
                <p className="text-xs text-[#ffd700] font-bold tracking-widest uppercase">
                  {siteSettings?.studioSlogan || 'Som do Gueto'}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {siteSettings?.bio || 'Gravadora independente e produtora focada na cultura hip-hop, trap, funk consciente e produções urbanas da periferia.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href={siteSettings?.instagramUrl || 'https://instagram.com'} 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#161720] border border-gray-800 flex items-center justify-center text-gray-300 hover:text-[#ffd700] hover:border-[#ffd700]/40 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href={siteSettings?.youtubeUrl || 'https://youtube.com'} 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#161720] border border-gray-800 flex items-center justify-center text-gray-300 hover:text-[#ffd700] hover:border-[#ffd700]/40 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href={siteSettings?.spotifyUrl || 'https://spotify.com'} 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#161720] border border-gray-800 flex items-center justify-center text-gray-300 hover:text-[#ffd700] hover:border-[#ffd700]/40 transition-colors"
              >
                <Music className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-[#ffd700] pl-3">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => { setActivePage('home'); window.scrollTo({ top: 0 }); }} className="hover:text-[#ffd700] transition-colors">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('musics'); window.scrollTo({ top: 0 }); }} className="hover:text-[#ffd700] transition-colors">
                  MÚSICAS
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('instrumentals'); window.scrollTo({ top: 0 }); }} className="hover:text-[#ffd700] transition-colors">
                  INSTRUMENTAIS
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('beat-store'); window.scrollTo({ top: 0 }); }} className="hover:text-[#ffd700] transition-colors">
                  LOJA DE BEATS
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('artists'); window.scrollTo({ top: 0 }); }} className="hover:text-[#ffd700] transition-colors">
                  ARTISTA
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('producer'); window.scrollTo({ top: 0 }); }} className="hover:text-[#ffd700] transition-colors">
                  PRODUTORA
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Admin & Documentation */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-[#ffd700] pl-3">
              Plataforma & Firebase
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => { setActivePage('login'); window.scrollTo({ top: 0 }); }} className="flex items-center gap-2 hover:text-[#ffd700] transition-colors">
                  <ShieldCheck className="w-4 h-4 text-[#ffd700]" />
                  Área do Administrador
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('guide'); window.scrollTo({ top: 0 }); }} className="hover:text-[#ffd700] transition-colors">
                  Guia de Hospedagem & Firebase
                </button>
              </li>
              <li className="text-xs text-gray-500 pt-2">
                Base de dados sincronizada via Firebase Firestore.
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-[#ffd700] pl-3">
              Receba Lançamentos
            </h4>
            <p className="text-xs text-gray-400 mb-3">
              Inscreva-se para receber novos beats em primeira mão e cupons de desconto.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Seu melhor e-mail..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14151c] border border-gray-800 focus:border-[#ffd700] text-sm text-white placeholder-gray-500 outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#ffd700] hover:bg-[#eab308] text-black font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-md shadow-[#ffd700]/10"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Inscrever-se</span>
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-green-400 mt-2 font-medium">
                ✓ Cadastrado com sucesso no Som do Gueto!
              </p>
            )}
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 {siteSettings?.studioName || 'Melo Music Record'} - {siteSettings?.studioSlogan || 'Som do Gueto'}. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Produzido com <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> para a cultura da música urbana.
          </p>
        </div>
      </div>
    </footer>
  );
};
