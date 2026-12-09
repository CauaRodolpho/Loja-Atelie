import { createContext, useContext } from 'react';
import type { Product, StoreSettings } from '../types';
export type Category = { id: string; name: string; slug: string };
export const CatalogContext = createContext<{ products: Product[]; categories: Category[]; settings?: StoreSettings }>({ products: [], categories: [] });
export const useCatalog = () => useContext(CatalogContext);
