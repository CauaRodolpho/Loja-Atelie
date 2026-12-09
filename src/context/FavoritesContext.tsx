import { FavoritesContext } from '../hooks/useFavorites';
import { useState, useEffect, useCallback, type ReactNode } from 'react';
import { useCatalog } from '../hooks/useCatalog';
import type { Product } from '../types';
export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const { products } = useCatalog();
  const [saved, setSaved] = useState<Product[]>(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem('anacraft_favorites') ?? '[]');
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((p): p is Product => p && typeof p.productId === 'string' && typeof p.name === 'string' && typeof p.imageUrl === 'string' && Number.isFinite(p.price)).filter((p, i, all) => all.findIndex(x => x.productId === p.productId) === i);
    } catch { return []; }
  });
  const favorites = saved.map(p => products.find(current => current.productId === p.productId) ?? { ...p, isActive: false });
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => { try { localStorage.setItem('anacraft_favorites', JSON.stringify(saved)); } catch { /* Continue in memory. */ } }, [saved]);
  const closeFavorites = useCallback(() => setIsFavoritesOpen(false), []);
  const toggleFavorite = (product: Product) => {
    const exists = saved.some(p => p.productId === product.productId);
    setSaved(previous => exists ? previous.filter(p => p.productId !== product.productId) : [...previous, product]);
    setAnnouncement(`${product.name} ${exists ? 'removido dos' : 'adicionado aos'} favoritos.`);
  };
  return <FavoritesContext.Provider value={{ favorites, isFavoritesOpen, openFavorites: () => setIsFavoritesOpen(true), closeFavorites, toggleFavorite, isFavorite: id => saved.some(p => p.productId === id), totalFavorites: favorites.length }}>{children}<span className="sr-only" role="status" aria-live="polite">{announcement}</span></FavoritesContext.Provider>;
};
