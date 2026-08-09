import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, QrCode, CreditCard, Copy, CheckCircle2, Download, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

interface CheckoutModalProps {
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ onClose }) => {
  const { cart, totalPrice, clearCart, setIsCartOpen } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [copiedPix, setCopiedPix] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const fakePixKey = "00020126580014BR.GOV.BCB.PIX0136melo-record-beats-pix-key-2026520400005303986540699.005802BR5918MELO MUSIC RECORD6009SAO PAULO62070503***6304E8A9";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(fakePixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsPaid(true);
    }, 2000);
  };

  const handleFinishAndDownload = () => {
    clearCart();
    setIsCartOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#12131c] border-2 border-[#ffd700] rounded-2xl max-w-xl w-full p-6 text-white shadow-2xl relative font-['Outfit']">
        
        {/* Close */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-gray-800/50 rounded-xl"
        >
          <X className="w-5 h-5" />
        </button>

        {!isPaid ? (
          <div>
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-800">
              <div className="p-2 rounded-xl bg-[#ffd700]/10 text-[#ffd700] border border-[#ffd700]/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  Checkout Seguro - Som do Gueto
                </h3>
                <p className="text-xs text-gray-400">
                  Total a pagar: <span className="text-[#ffd700] font-bold text-sm">R$ {totalPrice.toFixed(2)}</span>
                </p>
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => setPaymentMethod('pix')}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold uppercase transition-all ${
                  paymentMethod === 'pix'
                    ? 'bg-[#ffd700] text-black border-[#ffd700] shadow-md shadow-[#ffd700]/20'
                    : 'bg-[#181924] text-gray-300 border-gray-800'
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>Pix (Aprovação Instantânea)</span>
              </button>

              <button
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold uppercase transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-[#ffd700] text-black border-[#ffd700] shadow-md shadow-[#ffd700]/20'
                    : 'bg-[#181924] text-gray-300 border-gray-800'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Cartão de Crédito</span>
              </button>
            </div>

            {/* Customer Details */}
            <div className="space-y-3 mb-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Seu Nome Completo:
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="Nome para emissão de contrato"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Seu Melhor E-mail (Receberá os Beats em HQ):
                </label>
                <input 
                  type="email" 
                  required
                  placeholder="seuemail@exemplo.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-[#181924] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>
            </div>

            {/* Pix View */}
            {paymentMethod === 'pix' ? (
              <div className="bg-[#171823] p-4 rounded-xl border border-gray-800 text-center space-y-4">
                <div className="inline-block bg-white p-3 rounded-2xl shadow-lg border-2 border-[#ffd700]">
                  {/* Generated QR Code placeholder canvas visual */}
                  <div className="w-40 h-40 bg-black flex flex-col items-center justify-center rounded-xl text-xs font-mono p-2 text-white relative">
                    <QrCode className="w-24 h-24 text-[#ffd700]" />
                    <span className="text-[10px] text-gray-400 mt-1 font-bold">PIX MELO RECORD</span>
                  </div>
                </div>

                <p className="text-xs text-gray-300">
                  Escaneie o QR Code ou copie a chave Pix abaixo para pagar R$ {totalPrice.toFixed(2)}
                </p>

                <div className="flex gap-2">
                  <input 
                    type="text" 
                    readOnly 
                    value={fakePixKey}
                    className="flex-1 bg-[#0d0e14] border border-gray-800 text-gray-400 text-xs px-3 py-2 rounded-xl truncate"
                  />
                  <button
                    onClick={handleCopyPix}
                    className="px-3.5 py-2 bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/30 hover:bg-[#ffd700]/30 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedPix ? 'Copiado!' : 'Copiar Pix'}</span>
                  </button>
                </div>

                <button
                  onClick={handleSimulatePayment}
                  disabled={isProcessing}
                  className="w-full py-3 bg-[#ffd700] hover:bg-[#eab308] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-[#ffd700]/10 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <span>Confirmando Pagamento...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 fill-black" />
                      <span>Simular Pagamento Aprovado (Pix)</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              /* Card View */
              <form onSubmit={handleSimulatePayment} className="space-y-3 bg-[#171823] p-4 rounded-xl border border-gray-800">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">
                    Número do Cartão:
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-[#0d0e14] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">
                      Validade:
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="MM/AA"
                      value={cardExp}
                      onChange={(e) => setCardExp(e.target.value)}
                      className="w-full bg-[#0d0e14] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">
                      CVV:
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="123"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-[#0d0e14] border border-gray-800 focus:border-[#ffd700] rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3 bg-[#ffd700] hover:bg-[#eab308] text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all mt-3"
                >
                  {isProcessing ? 'Processando Cartão...' : `Pagar R$ ${totalPrice.toFixed(2)}`}
                </button>
              </form>
            )}

          </div>
        ) : (
          /* Payment Confirmed Success Screen */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto border-2 border-green-500/50 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-extrabold text-white">
              Pagamento Confirmado!
            </h3>

            <p className="text-sm text-gray-300 max-w-md mx-auto">
              Parabéns! Seus beats foram liberados com sucesso. O contrato de licença assinado também foi enviado para o seu e-mail.
            </p>

            <div className="bg-[#171823] p-4 rounded-xl border border-gray-800 space-y-2 text-left">
              <p className="text-xs text-[#ffd700] font-bold uppercase">Arquivos Liberados para Download:</p>
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-gray-800/50">
                  <span className="font-bold text-white">{item.beat.title} ({item.licenseTier.toUpperCase()})</span>
                  <a 
                    href={item.beat.audioUrl}
                    download
                    className="flex items-center gap-1 text-[#ffd700] hover:underline font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Baixar WAV/MP3
                  </a>
                </div>
              ))}
            </div>

            <button
              onClick={handleFinishAndDownload}
              className="w-full py-3.5 bg-gradient-to-r from-[#ffd700] to-[#f59e0b] text-black font-extrabold text-sm uppercase tracking-wider rounded-xl hover:scale-105 transition-all shadow-lg shadow-[#ffd700]/20"
            >
              Concluir e Voltar ao Site
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
