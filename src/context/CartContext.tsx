import React, { createContext, useContext, useState, useEffect } from 'react';
import { Beat, CartItem, LicenseTier } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (beat: Beat, licenseTier: LicenseTier) => void;
  removeFromCart: (beatId: string, licenseTier: LicenseTier) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalPrice: number;
  discountPercentage: number;
  applyCoupon: (code: string) => boolean;
  appliedCoupon: string | null;
  calculateBeatPrice: (beat: Beat, tier: LicenseTier) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('melo_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('melo_cart', JSON.stringify(cart));
  }, [cart]);

  const calculateBeatPrice = (beat: Beat, tier: LicenseTier): number => {
    switch (tier) {
      case 'mp3': return beat.mp3Price;
      case 'wav': return beat.wavPrice;
      case 'stems': return beat.stemsPrice;
      case 'exclusive': return beat.exclusivePrice;
      default: return beat.mp3Price;
    }
  };

  const addToCart = (beat: Beat, licenseTier: LicenseTier) => {
    const price = calculateBeatPrice(beat, licenseTier);
    setCart((prev) => {
      // Check if item exists with same beat & tier
      const exists = prev.some((item) => item.beat.id === beat.id && item.licenseTier === licenseTier);
      if (exists) return prev;
      return [...prev, { beat, licenseTier, price }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (beatId: string, licenseTier: LicenseTier) => {
    setCart((prev) => prev.filter((item) => !(item.beat.id === beatId && item.licenseTier === licenseTier)));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setDiscountPercentage(0);
  };

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'GUETO10' || cleanCode === 'MELO2026') {
      setDiscountPercentage(15);
      setAppliedCoupon(cleanCode);
      return true;
    }
    return false;
  };

  const rawTotal = cart.reduce((acc, item) => acc + item.price, 0);
  const totalPrice = discountPercentage > 0 ? rawTotal * (1 - discountPercentage / 100) : rawTotal;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalPrice,
        discountPercentage,
        applyCoupon,
        appliedCoupon,
        calculateBeatPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
