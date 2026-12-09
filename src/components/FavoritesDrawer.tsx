import { ProductPrice } from './ProductPrice';
import { Heart, Pencil, ArrowRight, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import { ShopModal } from './ShopModal';
export const FavoritesDrawer = () => {
  const { isFavoritesOpen, closeFavorites, favorites, toggleFavorite, totalFavorites } = useFavorites();
  return <ShopModal open={isFavoritesOpen} onClose={closeFavorites} title="Meus favoritos" subtitle="Os mimos que você quer guardar por perto." id="favorites-title" icon={<Heart size={26} strokeWidth={1.6} fill="currentColor" />} count={totalFavorites}>
    <div className="shop-modal-scroll">
      {!favorites.length ? <div className="shop-empty"><span className="shop-empty-icon"><Heart size={44} strokeWidth={1.4} aria-hidden="true" /></span><h3>Um lugar para seus próximos mimos</h3><p>Toque no coração dos produtos que você amou. Eles ficam guardados aqui para você escolher com calma.</p><Link to="/catalogo" onClick={closeFavorites} className="shop-primary">Explorar catálogo <ArrowRight size={18} aria-hidden="true" /></Link></div>
        : <div className="favorites-grid">{favorites.map(product => <article className="favorite-card" key={product.productId}>
          <div className="favorite-photo"><img src={product.imageUrl} alt={product.name} loading="lazy" /><button onClick={() => toggleFavorite(product)} className="shop-icon-button favorite-remove" aria-label={'Remover ' + product.name + ' dos favoritos'}><Trash2 size={19} strokeWidth={1.6} aria-hidden="true" /></button><span className="favorite-heart" aria-hidden="true"><Heart size={16} fill="currentColor" /></span></div>
          <div className="favorite-copy"><h3 className="font-bold">{product.name}</h3><p className="shop-price"><ProductPrice product={product} /></p>{product.isActive === false ? <p className="text-sm text-gray-600">Produto indisponível no momento</p> : <Link to={'/produto/' + product.productId} onClick={closeFavorites} className="shop-secondary"><Pencil size={17} aria-hidden="true" /> Personalizar e adicionar</Link>}</div>
        </article>)}</div>}
    </div>
    {!!favorites.length && <footer className="shop-modal-footer"><p className="text-sm text-gray-600">Favoritos salvos neste navegador, para escolher no seu tempo.</p><Link to="/catalogo" onClick={closeFavorites} className="shop-text-link">Continuar explorando <ArrowRight size={17} aria-hidden="true" /></Link></footer>}
  </ShopModal>;
};
