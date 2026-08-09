import React, { useState } from 'react';
import { Beat, LicenseTier } from '../types';
import { useCart } from '../context/CartContext';
import { X, Check, ShieldCheck, Sparkles, FileText, Music, Disc } from 'lucide-react';

interface BeatLicenseModalProps {
  beat: Beat | null;
  onClose: () => void;
}

export const BeatLicenseModal: React.FC<BeatLicenseModalProps> = ({ beat, onClose }) => {
  const { addToCart, calculateBeatPrice } = useCart();
  const [selectedTier, setSelectedTier] = useState<LicenseTier>('mp3');

  if (!beat) return null;

  const licenses: { tier: LicenseTier; title: string; price: number; badge: string; features: string[] }[] = [
    {
      tier: 'mp3',
      title: 'Licença MP3 (Standard Lease)',
      price: beat.mp3Price,
      badge: 'Popular',
      features: [
        'Arquivo MP3 de Alta Qualidade (320kbps)',
        'Até 100.000 Streams nas Plataformas',
        'Distribuição em Spotify, Apple & Deezer',
        'Uso para Shows Não-Lucrativos',
        'Tag da Melo Beats Removida'
      ]
    },
    {
      tier: 'wav',
      title: 'Licença WAV (Professional Lease)',
      price: beat.wavPrice,
      badge: 'Recomendado para Gravadoras',
      features: [
        'Arquivos MP3 + WAV de Alta Definição (24-bit)',
        'Até 500.000 Streams nas Plataformas',
        'Inclusão em videoclipe no YouTube',
        'Execução em Rádios Comunitárias e Regionais',
        'Contrato Assinado Digitalmente'
      ]
    },
    {
      tier: 'stems',
      title: 'Stems / Trackout (Sessão Completa)',
      price: beat.stemsPrice,
      badge: 'Para Mixagem & Masterização',
      features: [
        'Pistas Separadas em WAV (Bumbo, Caixa, Sintetizadores)',
        'Streams Ilimitados',
        'Liberdade Total para Edit / Arranjo do Beat',
        'Inclusão em Shows Pagos & Comercial',
        'Suporte de Mixagem com a Melo Beats'
      ]
    },
    {
      tier: 'exclusive',
      title: 'Direitos Exclusivos (Master Buyout)',
      price: beat.exclusivePrice,
      badge: 'Exclusividade Total',
      features: [
        'Propriedade Exclusiva dos Direitos do Beat',
        'O Beat é Removido Imediatamente da Loja',
        'Vendas & Streams Sem Nenhum Limite',
        'Sessão Multi-track + Pro Tools Project',
        'Contrato de Transferência de Direitos Autorais'
      ]
    }
  ];

  const handleAddToCart = () => {
    addToCart(beat, selectedTier);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#12131b] border-2 border-[#ffd700]/40 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 text-white shadow-2xl relative font-['Outfit']">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-gray-800/50 rounded-xl"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-800">
          <img 
            src={beat.coverUrl} 
            alt={beat.title} 
            className="w-16 h-16 rounded-xl object-cover border border-[#ffd700]/30 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#ffd700]/10 text-[#ffd700] text-xs font-bold px-2 py-0.5 rounded border border-[#ffd700]/30">
                {beat.genre}
              </span>
              <span className="text-xs text-gray-400 font-mono">
                {beat.bpm} BPM • Tom: {beat.musicalKey}
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              {beat.title}
            </h3>
            <p className="text-xs text-gray-400">
              Produzido por <span className="text-[#ffd700] font-bold">{beat.producer}</span>
            </p>
          </div>
        </div>

        <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">
          Selecione o Tipo de Licença:
        </h4>

        {/* License Grid Options */}
        <div className="space-y-3 mb-6">
          {licenses.map((lic) => {
            const isSelected = selectedTier === lic.tier;
            return (
              <div
                key={lic.tier}
                onClick={() => setSelectedTier(lic.tier)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#ffd700]/10 border-[#ffd700] shadow-lg shadow-[#ffd700]/10'
                    : 'bg-[#181922] border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      isSelected ? 'border-[#ffd700] bg-[#ffd700]' : 'border-gray-600'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 text-black font-extrabold" />}
                    </div>
                    <span className="font-bold text-base text-white">
                      {lic.title}
                    </span>
                    <span className="text-[10px] bg-[#ffd700]/20 text-[#ffd700] px-2 py-0.5 rounded font-bold uppercase">
                      {lic.badge}
                    </span>
                  </div>
                  <span className="text-lg font-extrabold text-[#ffd700]">
                    R$ {lic.price.toFixed(2)}
                  </span>
                </div>

                <ul className="text-xs text-gray-400 space-y-1 pl-7 list-disc">
                  {lic.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">Total Selecionado:</p>
            <p className="text-2xl font-extrabold text-[#ffd700]">
              R$ {calculateBeatPrice(beat, selectedTier).toFixed(2)}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ffd700] to-[#f59e0b] text-black font-extrabold rounded-xl text-sm uppercase tracking-wider hover:scale-105 transition-all shadow-lg shadow-[#ffd700]/20"
          >
            <Sparkles className="w-4 h-4 fill-black" />
            <span>Adicionar ao Carrinho</span>
          </button>
        </div>

      </div>
    </div>
  );
};
