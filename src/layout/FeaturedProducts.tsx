import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCatalog } from '../hooks/useCatalog';
import { ProductCard } from '../components/ProductCard';
import { selectFeaturedProducts } from '../utils/featured';

export function FeaturedProducts() {
  const { products: PRODUCTS } = useCatalog();
  const featured = selectFeaturedProducts(PRODUCTS);
  if (!featured.length) return null;
  return <section id="produtos" className="page-container py-10 sm:py-16">
    <div className="mb-8 text-center">
      <span className="font-handwritten text-2xl text-[#b93857]">Seleção especial</span>
      <h2 className="mt-1 font-handwritten text-4xl font-bold text-brand-dark sm:text-5xl">Mimos em destaque</h2>
    </div>
    <div className="featured-product-grid grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 sm:gap-6">{featured.map(product => <ProductCard key={product.productId} product={product} />)}</div>
    <div className="mt-8 text-center"><Link to="/catalogo" className="catalog-button inline-flex min-h-12 items-center gap-2 rounded-full border border-[#b93857] px-6 py-3 font-bold text-[#b93857]">Ver todos os produtos <ArrowRight className="h-4 w-4" /></Link></div>
  </section>;
}
