import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PageView } from '../types';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  Disc, 
  ShieldCheck 
} from 'lucide-react';

interface LoginPageProps {
  setActivePage: (page: PageView) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ setActivePage }) => {
  const { login } = useAuth();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const success = login(username, password);
    if (success) {
      setActivePage('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setErrorMsg('Usuário ou palavra-passe incorretos.');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 font-['Outfit']">
      <div className="bg-[#12131c] border-2 border-[#ffd700]/40 rounded-3xl max-w-md w-full p-8 shadow-2xl relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffd700]/10 blur-3xl rounded-full pointer-events-none" />

        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ffd700] to-[#b8860b] p-0.5 mx-auto mb-4 shadow-lg shadow-[#ffd700]/20">
            <div className="w-full h-full bg-[#0f1016] rounded-[14px] flex items-center justify-center">
              <Disc className="w-9 h-9 text-[#ffd700] animate-spin-slow" />
            </div>
          </div>

          <h2 className="text-2xl font-black text-white uppercase tracking-wider font-['Montserrat']">
            Acesso <span className="text-[#ffd700]">Restrito</span>
          </h2>
          <p className="text-xs text-[#ffd700] font-bold tracking-widest uppercase mt-1">
            Melo Music Record • Som do Gueto
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          
          {errorMsg && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 font-medium">
              ⚠️ {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1.5">
              Usuário do Administrador:
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                required
                placeholder="Nome de usuário"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#181924] border border-gray-700 focus:border-[#ffd700] rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1.5">
              Palavra-Passe (Senha):
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type={showPassword ? 'text' : 'password'} 
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#181924] border border-gray-700 focus:border-[#ffd700] rounded-xl pl-10 pr-10 py-3 text-sm text-white outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-[#ffd700] via-[#f59e0b] to-[#d97706] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:scale-[1.02] transition-transform shadow-lg shadow-[#ffd700]/20 flex items-center justify-center gap-2 mt-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Entrar no Painel</span>
          </button>

        </form>

      </div>
    </div>
  );
};
