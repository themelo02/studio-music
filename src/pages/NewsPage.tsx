import React, { useState } from 'react';
import { NewsArticle } from '../types';
import { useData } from '../context/DataContext';
import { 
  Newspaper, 
  Search, 
  Clock, 
  User, 
  X, 
  ArrowRight, 
  Share2, 
  MessageSquare,
  Sparkles
} from 'lucide-react';

export const NewsPage: React.FC = () => {
  const { news } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const categories = ['Todas', 'Lançamentos', 'Entrevistas', 'Produção Musical', 'Cultura do Gueto', 'Eventos'];

  const filteredNews = news.filter((item) => {
    return selectedCategory === 'Todas' || item.category === selectedCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-['Outfit'] space-y-8">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#171824] via-[#12131d] to-[#1a1b26] p-8 rounded-3xl border border-[#ffd700]/30 shadow-2xl">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs font-bold uppercase mb-3">
            <Newspaper className="w-4 h-4" />
            <span>Jornalismo Cultural & Informação</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight font-['Montserrat']">
            Notícias <span className="text-[#ffd700]">Som do Gueto</span>
          </h1>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">
            Fique por dentro das novidades da gravadora Melo Music Record, dicas para beatmakers, entrevistas exclusivas com artistas e bastidores da cultura hip-hop.
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-[#ffd700] text-black shadow-md shadow-[#ffd700]/20'
                : 'bg-[#12131c] text-gray-400 hover:text-white border border-gray-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((article) => (
          <div 
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="bg-[#141520] border border-gray-800 hover:border-[#ffd700]/50 rounded-2xl overflow-hidden shadow-xl group cursor-pointer flex flex-col justify-between transition-all hover:-translate-y-1"
          >
            <div>
              <div className="relative aspect-video overflow-hidden bg-gray-900">
                <img 
                  src={article.coverUrl} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#ffd700] text-black text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider">
                  {article.category}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-2 font-mono">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#ffd700]" />
                    {article.author}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-500" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-extrabold text-xl text-white leading-snug group-hover:text-[#ffd700] transition-colors mb-3">
                  {article.title}
                </h3>

                <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs text-[#ffd700] font-bold uppercase border-t border-gray-800/60 mt-2">
              <span>Ler Notícia Completa</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>

          </div>
        ))}
      </div>

      {/* ARTICLE READER MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#12131c] border-2 border-[#ffd700]/40 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 text-white shadow-2xl relative font-['Outfit']">
            
            <button 
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-gray-800/50 rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="bg-[#ffd700] text-black text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider inline-block mb-3">
              {selectedArticle.category}
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-3">
              {selectedArticle.title}
            </h2>

            <div className="flex items-center gap-4 text-xs text-gray-400 mb-6 pb-4 border-b border-gray-800 font-mono">
              <span>Por {selectedArticle.author}</span>
              <span>•</span>
              <span>Publicado em {selectedArticle.publishedAt}</span>
              <span>•</span>
              <span>{selectedArticle.readTime} de leitura</span>
            </div>

            <img 
              src={selectedArticle.coverUrl} 
              alt={selectedArticle.title}
              className="w-full h-64 object-cover rounded-xl mb-6 border border-gray-800"
            />

            <div className="prose prose-invert max-w-none text-sm text-gray-300 leading-relaxed whitespace-pre-line font-['Outfit']">
              {selectedArticle.content}
            </div>

            <div className="mt-8 pt-4 border-t border-gray-800 flex items-center justify-between">
              <span className="text-xs text-gray-500">Melo Music Record • Som do Gueto</span>
              <button 
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2 bg-[#ffd700] text-black font-extrabold text-xs uppercase rounded-xl"
              >
                Fechar
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
