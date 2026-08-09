import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CheckoutModal } from './CheckoutModal';
import { X, Trash2, Tag, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    clearCart, 
    isCartOpen, 
    setIsCartOpen, 
    totalPrice, 
    discountPercentage, 
    applyCoupon, 
    appliedCoupon 
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const success = applyCoupon(couponCode);
    if (!success) {
      setCouponError('Cupom inválido. Tente GUETO10');
    } else {
      setCouponCode('');
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
        <div className="bg-[#111219] border-l border-[#ffd700]/30 w-full max-w-md h-full flex flex-col p-6 shadow-2xl text-white font-['Outfit'] relative">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-[#ffd700]" />
              <h3 className="text-lg font-extrabold text-white tracking-wide uppercase">
                Carrinho de Beats
              </h3>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-gray-400 hover:text-white bg-gray-800/50 rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto py-4 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400">
                <ShoppingBag className="w-16 h-16 text-gray-700 mb-3" />
                <p className="text-base font-bold text-gray-300">Seu carrinho está vazio</p>
                <p className="text-xs text-gray-500 mt-1">
                  Explore a Loja de Beats para adicionar instrumentais de peso.
                </p>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div 
                  key={`${item.beat.id}-${item.licenseTier}-${idx}`}
                  className="bg-[#171822] border border-gray-800 p-3.5 rounded-xl flex items-center justify-between gap-3 group"
                >
                  <img 
                    src={item.beat.coverUrl} 
                    alt={item.beat.title}
                    className="w-14 h-14 rounded-lg object-cover border border-gray-700" 
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-white truncate">
                      {item.beat.title}
                    </h4>
                    <p className="text-xs text-[#ffd700] uppercase font-bold tracking-wider">
                      Licença: {item.licenseTier.toUpperCase()}
                    </p>
                    <p className="text-xs text-gray-400">
                      R$ {item.price.toFixed(2)}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.beat.id, item.licenseTier)}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    title="Remover"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Coupon Code Input */}
          {cart.length > 0 && (
            <div className="pt-4 border-t border-gray-800 space-y-3">
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Cupom de Desconto (ex: GUETO10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 bg-[#181924] border border-gray-700 focus:border-[#ffd700] rounded-xl px-3 py-2 text-xs text-white uppercase outline-none"
                />
                <button 
                  type="submit"
                  className="px-4 py-2 bg-[#ffd700]/20 text-[#ffd700] border border-[#ffd700]/40 hover:bg-[#ffd700]/30 rounded-xl text-xs font-bold uppercase"
                >
                  Aplicar
                </button>
              </form>

              {appliedCoupon && (
                <p className="text-xs text-green-400 flex items-center gap-1 font-medium">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Cupom <span className="font-bold">{appliedCoupon}</span> aplicado ({discountPercentage}% de desconto)!
                </p>
              )}

              {couponError && (
                <p className="text-xs text-red-400 font-medium">{couponError}</p>
              )}

              {/* Total Calculation */}
              <div className="bg-[#181924] p-4 rounded-xl border border-gray-800 space-y-2">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Itens no carrinho:</span>
                  <span>{cart.length}</span>
                </div>
                {discountPercentage > 0 && (
                  <div className="flex justify-between text-xs text-green-400 font-medium">
                    <span>Desconto ({discountPercentage}%):</span>
                    <span>- R$ {(totalPrice * (discountPercentage / (100 - discountPercentage))).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-extrabold text-white pt-2 border-t border-gray-700">
                  <span>Total Final:</span>
                  <span className="text-[#ffd700]">R$ {totalPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-[#ffd700] via-[#f59e0b] to-[#d97706] text-black font-extrabold text-sm uppercase tracking-wider rounded-xl hover:scale-[1.02] transition-transform shadow-lg shadow-[#ffd700]/20"
              >
                <span>Avançar para Pagamento</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-gray-500 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#ffd700]" />
                Download imediato em MP3/WAV após confirmação
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal 
          onClose={() => setIsCheckoutOpen(false)} 
        />
      )}
    </>
  );
};
