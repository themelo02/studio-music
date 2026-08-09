import React from 'react';
import { 
  Database, 
  Cloud, 
  Key, 
  ShieldCheck, 
  FileCode, 
  Server, 
  ShoppingBag, 
  CheckCircle2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

export const GuidePage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-['Outfit'] space-y-10 text-gray-300">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1e1a2b] p-8 rounded-3xl border-2 border-[#ffd700]/40 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-3">
          <Database className="w-4 h-4" />
          <span>Documentação Técnica & Arquitetura</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-['Montserrat']">
          Guia de Hospedagem & <span className="text-[#ffd700]">Backend Firebase</span>
        </h1>
        <p className="text-sm text-gray-300 mt-2 leading-relaxed">
          Manual completo passo a passo sobre a estrutura recomendada de arquivos, como conectar o banco de dados Firebase Firestore, Storage de áudios e autenticação para o sistema da <strong className="text-white">Melo Music Record / Som do Gueto</strong>.
        </p>
      </div>

      {/* SEÇÃO A: ESTRUTURA RECOMENDADA DE PASTAS */}
      <section className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl space-y-4">
        <h2 className="text-xl font-extrabold text-[#ffd700] uppercase flex items-center gap-2">
          <FileCode className="w-5 h-5 text-[#ffd700]" />
          A. Estrutura Recomendada de Pastas e Arquivos
        </h2>

        <div className="bg-[#0b0c10] p-4 rounded-xl font-mono text-xs text-gray-300 overflow-x-auto border border-gray-800 leading-relaxed">
          {`melo-music-record/
├── .env.example                # Variáveis de ambiente (API keys do Firebase)
├── package.json                # Dependências do projeto (React, Express, Firebase SDK)
├── vite.config.ts              # Configuração do bundler Vite
├── server.ts                   # Servidor Node.js Express para rotas e fallback SPA
├── public/                     # Mídias estáticas e favicon
├── src/
│   ├── assets/                 # Logotipos da Melo Record e ícones
│   ├── components/             # Componentes reutilizáveis
│   │   ├── Header.tsx          # Bar de navegação com logotipo e slogan
│   │   ├── Footer.tsx          # Rodapé com redes e newsletter
│   │   ├── AudioPlayer.tsx     # Player de áudio fixo no rodapé
│   │   ├── CartDrawer.tsx      # Carrinho de compras lateral
│   │   ├── CheckoutModal.tsx   # Modal de pagamento com QR Code Pix
│   │   └── BeatLicenseModal.tsx# Seletor de licenças (MP3, WAV, Exclusiva)
│   ├── context/                # Gerenciadores de estado global (Context API)
│   │   ├── AudioContext.tsx    # Controle da música em reprodução
│   │   ├── CartContext.tsx     # Carrinho de Beats e cupom de desconto
│   │   ├── AuthContext.tsx     # Autenticação e sessão do Administrador
│   │   └── DataContext.tsx     # Integração com Firestore / LocalStorage
│   ├── data/
│   │   └── initialData.ts      # Dados semente (Beats, Músicas e Notícias)
│   ├── firebase/
│   │   ├── firebase.ts         # Inicialização do SDK do Firebase
│   │   └── firestoreRules.json # Regras de segurança do banco de dados
│   ├── pages/                  # Telas do sistema
│   │   ├── Home.tsx            # Página Inicial (Lançamentos + Destaques)
│   │   ├── MusicPage.tsx       # Biblioteca de Músicas Melo Record
│   │   ├── BeatStorePage.tsx   # Loja de Beats (E-Commerce)
│   │   ├── OtherArtistsPage.tsx# Seção Outros Artistas
│   │   ├── NewsPage.tsx        # Blog e Jornal Som do Gueto
│   │   ├── LoginPage.tsx       # Página de Login do Administrador
│   │   ├── AdminDashboard.tsx  # Painel de Uploads e CRUD
│   │   └── GuidePage.tsx       # Este guia de hospedagem
│   ├── types.ts                # Definições de Tipos TypeScript (Track, Beat, News)
│   └── App.tsx                 # Roteador principal da aplicação`}
        </div>
      </section>

      {/* SEÇÃO B: PASSO A PASSO FIREBASE */}
      <section className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl space-y-6">
        <h2 className="text-xl font-extrabold text-[#ffd700] uppercase flex items-center gap-2">
          <Cloud className="w-5 h-5 text-[#ffd700]" />
          B. Como Conectar o Backend do Google Firebase
        </h2>

        <div className="space-y-4 text-sm">
          
          <div className="bg-[#181924] p-4 rounded-xl border border-gray-800">
            <h3 className="font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#ffd700] text-black text-xs font-black flex items-center justify-center">1</span>
              Criar o Projeto no Firebase Console
            </h3>
            <p className="text-xs text-gray-400">
              Acesse <strong>console.firebase.google.com</strong> e crie um novo projeto chamado <span className="text-white font-bold">"Melo Music Record"</span>.
            </p>
          </div>

          <div className="bg-[#181924] p-4 rounded-xl border border-gray-800">
            <h3 className="font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#ffd700] text-black text-xs font-black flex items-center justify-center">2</span>
              Ativar Serviços do Firebase
            </h3>
            <ul className="list-disc list-inside text-xs text-gray-400 space-y-1">
              <li><strong>Firebase Firestore Database:</strong> Crie as coleções <code className="text-[#ffd700]">tracks</code>, <code className="text-[#ffd700]">beats</code>, <code className="text-[#ffd700]">news</code> e <code className="text-[#ffd700]">other_artists</code>.</li>
              <li><strong>Firebase Storage:</strong> Para salvar os arquivos MP3/WAV de áudio e as capas JPG/PNG.</li>
              <li><strong>Firebase Authentication:</strong> Ative o login via Email/Senha para proteger o Painel Admin.</li>
            </ul>
          </div>

          <div className="bg-[#181924] p-4 rounded-xl border border-gray-800">
            <h3 className="font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#ffd700] text-black text-xs font-black flex items-center justify-center">3</span>
              Código de Inicialização (`src/firebase/firebase.ts`)
            </h3>
            <div className="bg-[#0b0c10] p-3 rounded-lg font-mono text-xs text-[#ffd700] border border-gray-800 overflow-x-auto">
{`import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "melo-record.firebaseapp.com",
  projectId: "melo-record",
  storageBucket: "melo-record.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);`}
            </div>
          </div>

        </div>
      </section>

      {/* SEÇÃO C: HOSPEDAGEM E MONETIZAÇÃO */}
      <section className="bg-[#12131c] border border-gray-800 p-6 rounded-2xl space-y-4">
        <h2 className="text-xl font-extrabold text-[#ffd700] uppercase flex items-center gap-2">
          <Server className="w-5 h-5 text-[#ffd700]" />
          C. Opções de Hospedagem Gratuita & Pagamentos Pix
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-[#181924] p-4 rounded-xl border border-gray-800">
            <h4 className="font-bold text-white text-sm mb-1">Firebase Hosting / Vercel</h4>
            <p className="text-gray-400">
              Instale o Firebase CLI (<code className="text-[#ffd700]">npm i -g firebase-tools</code>), rode <code className="text-[#ffd700]">firebase init hosting</code> e depois <code className="text-[#ffd700]">firebase deploy</code> para colocar o site no ar com SSL HTTPS gratuito.
            </p>
          </div>

          <div className="bg-[#181924] p-4 rounded-xl border border-gray-800">
            <h4 className="font-bold text-white text-sm mb-1">Integração Pix & Mercado Pago</h4>
            <p className="text-gray-400">
              Para receber as vendas da Loja de Beats diretamente na sua conta, crie uma credencial no Mercado Pago e gere o Pix em tempo real através da API oficial.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
