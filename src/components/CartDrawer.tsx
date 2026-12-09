import { quantityDescription, linePrice } from '../utils/commercial';
import { useState } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Pencil, Check, Heart, PackageCheck, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { ShopModal } from './ShopModal';
import { formatPrice } from '../utils/format';
import type { CartItem } from '../types';
function CartLine({ item, index }: { item: CartItem; index: number }) {
  const { removeFromCart, updateQuantity, updateCustomization } = useCart();
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(item.customValues);
  const unavailable = item.product.isActive === false;
  return <article className="cart-line">
    <img src={item.product.imageUrl} alt={item.product.name} className="cart-line-photo" />
    <div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><h3 className="font-bold">{item.product.name}</h3><button onClick={() => removeFromCart(index)} className="shop-icon-button shrink-0" aria-label={'Remover ' + item.product.name + ' da sacola'}><Trash2 size={18} strokeWidth={1.6} aria-hidden="true" /></button></div>
      {editing ? <form className="cart-custom-form" onSubmit={event => { event.preventDefault(); updateCustomization(index, values); setEditing(false); }}>
        {item.product.customizationOptions.map(option => <label key={option.id} className="field-label">{option.label}{option.required ? ' *' : ''}{option.type === 'select' ? <select className="field-input mt-1" required={option.required} value={values[option.id] ?? ''} onChange={e => setValues(previous => ({ ...previous, [option.id]: e.target.value }))}><option value="">Selecione</option>{option.options?.map(value => <option key={value}>{value}</option>)}</select> : <input className="field-input mt-1" type={option.type === 'color' ? 'color' : 'text'} required={option.required} maxLength={500} value={values[option.id] ?? (option.type === 'color' ? '#ffffff' : '')} onChange={e => setValues(previous => ({ ...previous, [option.id]: e.target.value }))} />}</label>)}
        <div className="flex flex-wrap gap-2"><button className="shop-secondary" type="submit"><Check size={17} aria-hidden="true" />Salvar personalização</button><button type="button" className="shop-text-link" onClick={() => setEditing(false)}>Cancelar</button></div>
      </form> : <>
        {!!Object.keys(item.customValues).length && <dl className="cart-custom-values">{Object.entries(item.customValues).map(([key, value]) => <div key={key}><dt>{item.product.customizationOptions.find(option => option.id === key)?.label ?? key}:</dt><dd>{value}</dd></div>)}</dl>}
        {!unavailable && (item.product.customizationMode ?? 'SITE') === 'SITE' && !!item.product.customizationOptions.length && <button className="shop-text-link" onClick={() => { setValues(Object.fromEntries(item.product.customizationOptions.map(option => [option.id, item.customValues[option.id] ?? (option.type === 'color' ? '#ffffff' : '')]))); setEditing(true); }}><Pencil size={15} aria-hidden="true" />Editar personalização</button>}
      </>}
      {item.package && <p className="text-sm font-bold text-[#a12d49]">{item.package.label} · {quantityDescription(item)}</p>}
      {item.priceChanged && <p className="text-sm text-amber-800">Preço ou composição atualizados. Confira o novo valor.</p>}
      {item.product.customizationMode === 'WHATSAPP' && <p className="text-sm text-gray-600">Personalização e fotos serão combinadas com a Ana no WhatsApp.</p>}
      {unavailable && <p className="mt-2 text-sm text-red-800">Produto indisponível. Remova-o para continuar.</p>}
      {item.needsReview && !editing && <p className="mt-2 text-sm text-red-800">As opções mudaram. Revise a personalização.</p>}
      <div className="cart-line-bottom"><div><p className="shop-price">{formatPrice(item.totalPrice)}</p><p className="text-xs text-gray-600">{formatPrice(linePrice(item))} / {item.packageId ? 'kit' : 'unidade'}</p></div><div className="shop-quantity"><button disabled={item.quantity <= (item.packageId ? 1 : item.product.minQuantity) || unavailable} onClick={() => updateQuantity(index, item.quantity - 1)} aria-label={'Diminuir quantidade de ' + item.product.name}><Minus size={16} aria-hidden="true" /></button><span aria-live="polite">{item.quantity}</span><button disabled={item.quantity >= Math.floor(10000 / (item.package?.units ?? 1)) || unavailable} onClick={() => updateQuantity(index, item.quantity + 1)} aria-label={'Aumentar quantidade de ' + item.product.name}><Plus size={16} aria-hidden="true" /></button></div></div>
    </div>
  </article>;
}
export const CartDrawer = () => {
  const { isCartOpen, closeCart, cart, subtotal, totalItems } = useCart();
  const unavailable = cart.some(item => item.product.isActive === false || item.needsReview);
  return <ShopModal open={isCartOpen} onClose={closeCart} title="Sua sacola de encomendas" subtitle="Cada detalhe pensado para deixar seu mimo do seu jeito." id="cart-title" icon={<ShoppingBag size={26} strokeWidth={1.6} />} count={totalItems}>
    {!cart.length ? <div className="shop-modal-scroll"><div className="shop-empty"><span className="shop-empty-icon"><ShoppingBag size={44} strokeWidth={1.4} aria-hidden="true" /></span><h3>Sua próxima encomenda começa aqui</h3><p>Escolha um mimo, personalize com carinho e guarde na sacola.</p><Link to="/catalogo" onClick={closeCart} className="shop-primary">Explorar catálogo <ArrowRight size={18} aria-hidden="true" /></Link></div></div> : <div className="cart-modal-layout">
      <div className="cart-items shop-modal-scroll">{cart.map((item, index) => <CartLine key={item.product.productId + JSON.stringify(item.customValues) + index} item={item} index={index} />)}<Link to="/catalogo" onClick={closeCart} className="shop-text-link mt-4"><Plus size={17} aria-hidden="true" />Escolher mais mimos</Link></div>
      <aside className="cart-summary"><h3 className="text-lg font-extrabold">Resumo da encomenda</h3><div className="flex justify-between gap-3 mt-5 text-sm"><span>Produtos ({totalItems})</span><span>{formatPrice(subtotal)}</span></div><div className="flex justify-between gap-3 mt-3 text-sm text-gray-600"><span>Entrega</span><span>A combinar</span></div><div className="cart-estimate"><span>Valor estimado</span><strong>{formatPrice(subtotal)}</strong></div><p className="text-sm text-gray-600">Produção sob encomenda. Prazo, frete e pagamento combinados com o ateliê.</p>
        {unavailable ? <p role="status" className="mt-4 text-sm text-red-800">Revise os itens sinalizados para continuar.</p> : <Link to="/encomenda" onClick={closeCart} className="shop-primary mt-5">Revisar encomenda <ArrowRight size={18} aria-hidden="true" /></Link>}
        <ul className="cart-reassurance"><li><Heart size={17} aria-hidden="true" />Feito com carinho, do seu jeito</li><li><PackageCheck size={17} aria-hidden="true" />Pedido registrado no ateliê</li><li><MessageCircle size={17} aria-hidden="true" />Finalização pelo WhatsApp</li></ul>
      </aside>
    </div>}
    {!!cart.length && !unavailable && <footer className="cart-mobile-action"><span>Valor estimado<strong>{formatPrice(subtotal)}</strong></span><Link to="/encomenda" onClick={closeCart} className="shop-primary">Revisar encomenda <ArrowRight size={18} aria-hidden="true" /></Link></footer>}
  </ShopModal>;
};
