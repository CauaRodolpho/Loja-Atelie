import { packagePrice, linePrice } from '../utils/commercial';
import { useCatalog } from '../hooks/useCatalog';
import { CartContext } from '../hooks/useCart';
import { useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Product, CartItem } from '../types';
const readCart = (): CartItem[] => {
  try {
    const value: unknown = JSON.parse(localStorage.getItem('anacraft_cart') ?? '[]');
    if (!Array.isArray(value)) return [];
    return value.slice(0, 50).filter((item): item is CartItem => item && typeof item.product?.productId === 'string' && typeof item.product?.name === 'string' && typeof item.product?.imageUrl === 'string' && Number.isFinite(item.product?.price) && Array.isArray(item.product?.customizationOptions) && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 10000 && item.customValues && typeof item.customValues === 'object' && !Array.isArray(item.customValues) && Object.values(item.customValues).every(v => typeof v === 'string' && v.length <= 500));
  } catch { return []; }
};
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { products } = useCatalog();
  const [saved, setCart] = useState<CartItem[]>(readCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cart = saved.map(item => {
    const current = products.find(p => p.productId === item.product.productId);
    if (!current) return { ...item, product: { ...item.product, isActive: false }, totalPrice: Math.round(linePrice(item) * 100) * item.quantity / 100 };
    const pack = item.packageId ? current.packages?.find(p => p.id === item.packageId && p.isActive) : undefined;
    const maxQuantity = Math.floor(10000 / (pack?.units ?? 1));
    const quantity = Math.min(maxQuantity, Math.max(item.packageId ? 1 : current.minQuantity, item.quantity));
    const options = (current.customizationMode ?? 'SITE') === 'SITE' ? current.customizationOptions : [];
    const siteMode = (current.customizationMode ?? 'SITE') === 'SITE';
    const needsReview = siteMode && (options.some(option => { const value = item.customValues[option.id]; return (option.required && !value?.trim()) || (value && option.type === 'select' && !option.options?.includes(value)); }) || Object.keys(item.customValues).some(key => !options.some(o => o.id === key)));
    const unitPrice = pack ? packagePrice(pack) : current.price;
    const priceChanged = linePrice(item) !== unitPrice || (item.package?.units != null && pack?.units !== item.package.units);
    return { ...item, customValues: siteMode ? item.customValues : {}, package: pack ?? item.package, product: { ...current, isActive: item.packageId && !pack ? false : current.isActive }, quantity, unitPrice, totalPrice: Math.round(unitPrice * 100) * quantity / 100, priceChanged, needsReview: Boolean(needsReview) };

  });
  useEffect(() => { try { localStorage.setItem('anacraft_cart', JSON.stringify(saved)); } catch { /* Keep the basket in memory. */ } }, [saved]);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const addToCart = (product: Product, quantity: number, customValues: Record<string, string> = {}, photoUrl = '', packageId?: string) => {
    if (!Number.isFinite(quantity) || product.isActive === false) return;
    const pack = packageId ? product.packages?.find(p => p.id === packageId && p.isActive) : undefined;
    if (packageId && !pack) return;
    const unitPrice = pack ? packagePrice(pack) : product.price;
    quantity = Math.min(Math.floor(10000 / (pack?.units ?? 1)), Math.max(pack ? 1 : product.minQuantity, Math.floor(quantity)));
    setCart(previous => {
      const same = (item: CartItem) => item.product.productId === product.productId && JSON.stringify(Object.entries(item.customValues).sort()) === JSON.stringify(Object.entries(customValues).sort()) && item.photoUrl === photoUrl && item.packageId === packageId;
      const existing = previous.findIndex(same);
      if (existing >= 0) return previous.map((item, index) => { if (index !== existing) return item; const totalQuantity = Math.min(Math.floor(10000 / (pack?.units ?? 1)), item.quantity + quantity); return { ...item, product, packageId, package: pack, unitPrice, quantity: totalQuantity, totalPrice: Math.round(unitPrice * 100) * totalQuantity / 100 }; });
      return [...previous, { product, packageId, package: pack, unitPrice, quantity, customValues, photoUrl, totalPrice: Math.round(unitPrice * 100) * quantity / 100 }];
    });
    setIsCartOpen(true);
  };
  const updateQuantity = (index: number, quantity: number) => {
    if (!Number.isFinite(quantity)) return;
    setCart(previous => previous.map((item, i) => i === index ? { ...item, quantity: Math.min(10000, Math.max(1, Math.floor(quantity))) } : item));
  };
  const updateCustomization = (index: number, customValues: Record<string, string>) => {
    setCart(previous => previous.map((item, i) => i === index ? { ...item, customValues } : item));
  };
  return <CartContext.Provider value={{ cart, isCartOpen, openCart: () => setIsCartOpen(true), closeCart, addToCart, removeFromCart: index => setCart(previous => previous.filter((_, i) => i !== index)), updateQuantity, updateCustomization, clearCart: () => setCart([]), totalItems: cart.reduce((sum, item) => sum + item.quantity, 0), subtotal: cart.reduce((sum, item) => sum + Math.round(item.totalPrice * 100), 0) / 100 }}>{children}</CartContext.Provider>;
};
