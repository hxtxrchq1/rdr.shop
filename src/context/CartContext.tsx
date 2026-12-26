import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Product, PRODUCTS } from '../data/products';

export interface CartItem {
  productId: string;
  size: 'S' | 'M' | 'L' | 'XL';
  quantity: number;
}

interface PricingBreakdown {
  totalItems: number;
  subtotalRegular: number;
  discount: number;
  finalTotal: number;
  promoLabel: string | null;
  nextPromoHint: string;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: string, size: 'S' | 'M' | 'L' | 'XL', quantity?: number) => void;
  updateQuantity: (productId: string, size: 'S' | 'M' | 'L' | 'XL', quantity: number) => void;
  removeItem: (productId: string, size: 'S' | 'M' | 'L' | 'XL') => void;
  clearCart: () => void;
  pricing: PricingBreakdown;
  getProduct: (productId: string) => Product | undefined;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const STORAGE_KEY = 'rdrest_cart_v1';

export function calculateBundlePricing(items: CartItem[]): PricingBreakdown {
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalRegular = items.reduce((acc, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return acc + (product ? product.price : 55) * item.quantity;
  }, 0);

  // Promo: 2 polos por S/100 · 3 por S/140
  const packsOf3 = Math.floor(totalItems / 3);
  const remainderAfter3 = totalItems % 3;
  const packsOf2 = Math.floor(remainderAfter3 / 2);
  const singles = remainderAfter3 % 2;

  const finalTotal = packsOf3 * 140 + packsOf2 * 100 + singles * 55;
  const discount = Math.max(0, subtotalRegular - finalTotal);

  let promoLabel: string | null = null;
  if (packsOf3 > 0 && packsOf2 > 0) {
    promoLabel = `Pack 3×S/140 + 2×S/100 aplicado`;
  } else if (packsOf3 > 0) {
    promoLabel = `Promo ${packsOf3 > 1 ? `${packsOf3}× ` : ''}3 polos por S/140 aplicada`;
  } else if (packsOf2 > 0) {
    promoLabel = `Promo 2 polos por S/100 aplicada`;
  }

  let nextPromoHint = 'Agrega polos para activar 2×S/100 o 3×S/140';
  if (totalItems === 1) {
    nextPromoHint = '¡Agrega 1 polo más y llévate 2 por S/100 (ahorras S/10)!';
  } else if (totalItems === 2) {
    nextPromoHint = '¡Agrega 1 polo más para subir al pack 3 por S/140 (ahorras S/25)!';
  } else if (totalItems >= 3 && remainderAfter3 === 1) {
    nextPromoHint = '¡Agrega 1 polo más para activar otro pack 2×S/100!';
  } else if (totalItems >= 3 && remainderAfter3 === 2) {
    nextPromoHint = '¡A 1 polo de completar otro pack 3×S/140!';
  } else if (totalItems >= 3 && remainderAfter3 === 0) {
    nextPromoHint = 'Máximo ahorro pack 3×S/140 desbloqueado.';
  }

  return {
    totalItems,
    subtotalRegular,
    discount,
    finalTotal,
    promoLabel,
    nextPromoHint,
  };
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addItem = (productId: string, size: 'S' | 'M' | 'L' | 'XL', quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.size === size);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, size, quantity }];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (productId: string, size: 'S' | 'M' | 'L' | 'XL', quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, size);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId && i.size === size ? { ...i, quantity } : i))
    );
  };

  const removeItem = (productId: string, size: 'S' | 'M' | 'L' | 'XL') => {
    setItems((prev) => prev.filter((i) => !(i.productId === productId && i.size === size)));
  };

  const clearCart = () => setItems([]);

  const pricing = useMemo(() => calculateBundlePricing(items), [items]);
  const getProduct = (productId: string) => PRODUCTS.find((p) => p.id === productId);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        pricing,
        getProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
