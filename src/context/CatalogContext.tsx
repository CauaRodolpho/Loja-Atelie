import { useEffect, useState, type ReactNode } from 'react';
import { CatalogContext, type Category } from '../hooks/useCatalog';
import { request, assetUrl } from '../api';
import type { Product, StoreSettings } from '../types';
type ApiProduct = Omit<Product, 'productId' | 'category' | 'price' | 'salePrice'> & { slug: string; category: Category; price: string; salePrice?: string | null };
export function CatalogProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<{ products: Product[]; categories: Category[]; settings: StoreSettings } | null>(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    const load = () => Promise.all([request<ApiProduct[]>('/products'), request<Category[]>('/categories'), request<StoreSettings>('/settings')]).then(([products, categories, settings]) => {
      if (active) { setCatalog({ products: products.map(p => ({ ...p, productId: p.slug, category: p.category.slug, regularPrice: Number(p.price), salePrice: p.salePrice == null ? null : Number(p.salePrice), price: Number(p.salePrice ?? p.price), imageUrl: assetUrl(p.imageUrl), galleryImages: (p.galleryImages ?? []).map(assetUrl), imageUrlSmall: p.imageUrlSmall ? assetUrl(p.imageUrlSmall) : undefined })), categories, settings: { ...settings, depositPercent: Number(settings.depositPercent) } }); setError(''); }
    }).catch(e => { if (active) setError(e.message); });
    void load();
    const timer = window.setInterval(load, 30000);
    const focus = () => { void load(); };
    window.addEventListener('focus', focus);
    return () => { active = false; window.clearInterval(timer); window.removeEventListener('focus', focus); };
  }, [attempt]);
  if (!catalog) return <main className="page-container py-16 text-center" aria-live="polite"><h1 className="text-2xl font-bold">{error ? 'Não foi possível carregar a loja' : 'Preparando seus mimos…'}</h1>{error && <><p className="mt-4">{error}</p><button onClick={() => { setError(''); setAttempt(a => a + 1); }} className="mt-5 min-h-12 rounded-full bg-[#b93857] px-6 text-white">Tentar novamente</button></>}</main>;
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}
