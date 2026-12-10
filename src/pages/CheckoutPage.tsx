import { useCatalog } from '../hooks/useCatalog';
import { estimateDeposit, paymentText, quantityDescription, linePrice } from '../utils/commercial';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useCart } from '../hooks/useCart';
import { request, assetUrl } from '../api';
import { formatPrice } from '../utils/format';
export interface SavedOrder { orderNumber: string; customerName: string; total: number; depositPercent?: number; depositAmount?: number; whatsappUrl: string; items: { id: string; name: string; quantity: number; packageLabel?: string; unitsPerPackage?: number; subtotal: string; imageUrl: string; customizations: Record<string, string> }[] }
export function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const { settings } = useCatalog();
  const percent = settings?.depositPercent ?? 10;
  const deposit = estimateDeposit(subtotal, percent);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [observations, setObservations] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const locked = useRef(false);
  const attempt = useRef<{ fingerprint: string; requestKey: string } | null>(null);
  const unavailable = cart.some(item => item.product.isActive === false || item.needsReview);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (locked.current || unavailable) return;
    locked.current = true; setBusy(true); setError('');
    const body = { customerName: name, customerPhone: phone, observations, items: cart.map(item => ({ productId: item.product.productId, packageId: item.packageId, expectedUnitPrice: linePrice(item), expectedUnits: item.package?.units ?? 1, quantity: item.quantity, customValues: item.customValues })) };
    const fingerprint = JSON.stringify(body);
    if (attempt.current?.fingerprint !== fingerprint) attempt.current = { fingerprint, requestKey: crypto.randomUUID() };
    let requestKey = attempt.current.requestKey;
    try {
      const pending = JSON.parse(sessionStorage.getItem('anacraft_pending_order') ?? 'null');
      if (pending?.fingerprint === fingerprint && typeof pending.requestKey === 'string') requestKey = pending.requestKey;
      sessionStorage.setItem('anacraft_pending_order', JSON.stringify({ fingerprint, requestKey }));
      attempt.current = { fingerprint, requestKey };
    } catch { /* Requests remain protected against duplicate clicks in memory. */ }
    try {
      const order = await request<SavedOrder>('/orders', { method: 'POST', body: JSON.stringify({ ...body, requestKey }) });
      try { sessionStorage.setItem('anacraft_last_order', JSON.stringify(order)); sessionStorage.removeItem('anacraft_pending_order'); } catch { /* Navigation state preserves confirmation. */ }
      clearCart();
      navigate('/pedido-confirmado', { state: order, replace: true });
    } catch (e) { setError(e instanceof Error ? e.message : 'Não foi possível salvar. Sua sacola foi preservada.'); window.dispatchEvent(new Event('focus')); }
    finally { locked.current = false; setBusy(false); }
  }
  if (!cart.length) return <section className="page-container py-16 text-center"><h1 className="text-2xl font-bold">Sua sacola está vazia</h1><Link to="/catalogo" className="mt-6 inline-block min-h-11 font-bold text-[#b93857]">Explorar produtos</Link></section>;
  return <section className="page-container py-8 sm:py-12">
    <Link to="/catalogo" className="inline-flex min-h-11 items-center gap-2 text-[#b93857]"><ArrowLeft size={18} /> Continuar escolhendo</Link>
    <h1 className="mt-3 text-3xl font-extrabold">Revisar sua encomenda</h1>
    <p className="mt-3 max-w-2xl text-gray-600">Confira os detalhes. Sua solicitação será salva no ateliê e você poderá conversar com a dona pelo WhatsApp para combinar pagamento, prazo e entrega.</p>
    <form onSubmit={submit} className="mt-8 grid items-start gap-6 lg:grid-cols-2">
      <section className="checkout-card"><h2 className="mb-5 text-lg font-bold">Como podemos falar com você?</h2>
        <label className="field-label" htmlFor="customer-name">Seu nome *</label><input id="customer-name" className="field-input mb-5" autoComplete="name" minLength={2} maxLength={100} required value={name} onChange={e => setName(e.target.value)} />
        <label className="field-label" htmlFor="customer-phone">WhatsApp com DDD *</label><input id="customer-phone" className="field-input mb-5" type="tel" autoComplete="tel" minLength={10} maxLength={25} required value={phone} onChange={e => setPhone(e.target.value)} placeholder="(16) 99999-9999" />
        <label className="field-label" htmlFor="customer-notes">Observações</label><textarea id="customer-notes" className="field-input" rows={4} maxLength={1000} value={observations} onChange={e => setObservations(e.target.value)} placeholder="Data desejada ou algum detalhe especial…" />
        <p className="mt-4 text-sm text-gray-600">Usaremos esses dados para atender sua encomenda. O endereço será combinado pelo WhatsApp.</p>
      </section>
      <section className="checkout-card"><h2 className="mb-5 text-lg font-bold">Sua encomenda</h2><ul className="space-y-5">{cart.map((item, i) => <li key={i} className="flex gap-3 border-b border-pink-100 pb-4"><img src={assetUrl(item.product.imageUrl)} alt="" className="h-16 w-16 rounded-xl object-cover" /><div className="min-w-0"><h3 className="font-bold">{item.product.name}</h3><p>{quantityDescription(item)} · {formatPrice(item.totalPrice)}</p>{Object.entries(item.customValues).map(([key, value]) => <p key={key} className="break-words text-sm text-gray-600">{item.product.customizationOptions.find(option => option.id === key)?.label ?? key}: {value}</p>)}{item.product.customizationMode === 'WHATSAPP' && <p className="text-sm text-gray-600">Fotos e personalização serão combinadas pelo WhatsApp.</p>}{item.priceChanged && <p className="text-sm text-amber-800">Preço atualizado. Confira o valor antes de registrar.</p>}{item.needsReview && <p className="text-red-700">As opções mudaram. Abra a sacola e edite a personalização.</p>}{item.product.isActive === false && <p className="text-red-700">Indisponível. Remova este produto da sacola.</p>}</div></li>)}</ul>
        <p className="mt-5 flex justify-between gap-4 font-bold">Valor estimado dos produtos <span>{formatPrice(subtotal)}</span></p><p className="mt-3 text-sm text-gray-600">Sem cobrança online. Frete e ajustes de personalização serão combinados com o ateliê.</p>
        <aside aria-labelledby="encomenda-info-title" className="mt-6 rounded-2xl border border-pink-200 bg-pink-50 p-5 text-sm leading-relaxed text-gray-700">
          <h3 id="encomenda-info-title" className="font-extrabold text-[#a12d49]">Informações importantes sobre sua encomenda 💕</h3>
          <p className="mt-3 font-bold text-[#a12d49]">Sinal estimado ({percent}%): {formatPrice(deposit)}</p>
          <p className="mt-3 whitespace-pre-line">{paymentText(settings?.paymentInstructions ?? '', percent, deposit)}</p>
          <p className="mt-3 whitespace-pre-line">{settings?.guidanceMessage}</p>
          <p className="mt-3">O valor final e o sinal serão confirmados pela Ana após combinar frete e ajustes. Nenhum pagamento é processado aqui.</p>
          <p className="mt-3">Você pode consultar nossas <Link to="/politicas/encomendas" className="font-semibold text-[#a12d49] underline">condições de encomenda</Link>, <Link to="/politicas/trocas-e-cancelamentos" className="font-semibold text-[#a12d49] underline">trocas e cancelamentos</Link> e <Link to="/politicas/privacidade" className="font-semibold text-[#a12d49] underline">política de privacidade</Link> antes de continuar. Enviar fotos para produzir sua peça não autoriza divulgação.</p>
        </aside>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-red-800">{error}</p>}
        <button disabled={busy || unavailable} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#b93857] px-5 py-3 font-bold text-white disabled:opacity-50"><WhatsAppIcon />{busy ? 'Salvando sua encomenda…' : 'Registrar e continuar no WhatsApp'}</button>
      </section>
    </form>
  </section>;
}
