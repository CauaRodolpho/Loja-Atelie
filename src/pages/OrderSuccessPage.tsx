import { useEffect } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import type { SavedOrder } from './CheckoutPage';
import { assetUrl } from '../api';
import { formatPrice } from '../utils/format';
function restore(): SavedOrder | null { try { return JSON.parse(sessionStorage.getItem('anacraft_last_order') ?? 'null'); } catch { return null; } }
export function OrderSuccessPage() {
  const { state } = useLocation();
  const order = (state as SavedOrder | null) ?? restore();
  const valid = order && /^AC-\d+$/.test(order.orderNumber) && Array.isArray(order.items) && /^https:\/\/wa\.me\/55\d+\?text=/.test(order.whatsappUrl);
  const url = valid ? order.whatsappUrl : '';
  useEffect(() => {
    if (!url) return;
    const key = `anacraft_redirected_${order?.orderNumber}`;
    try { if (sessionStorage.getItem(key)) return; } catch { /* Fall back to a single attempt per mount. */ }
    const timer = window.setTimeout(() => { try { sessionStorage.setItem(key, '1'); } catch { /* Optional persistence. */ } window.location.assign(url); }, 1200);
    return () => window.clearTimeout(timer);
  }, [url, order?.orderNumber]);
  if (!valid) return <Navigate to="/catalogo" replace />;
  return <section className="page-container py-10"><div className="mx-auto max-w-2xl rounded-3xl border border-pink-100 bg-white p-6 sm:p-9">
    <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-700" /><h1 className="mt-5 text-center text-3xl font-extrabold">Solicitação de encomenda salva!</h1><p className="mt-3 text-center text-2xl font-bold text-[#b93857]">{order.orderNumber}</p>
    <p className="mt-5 text-gray-700">{order.customerName}, a dona já pode encontrar seu pedido por esse número. Estamos abrindo o WhatsApp: envie a mensagem para combinar os próximos passos.</p>
    <a href={order.whatsappUrl} className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 font-bold text-white"><MessageCircle size={20} />Abrir WhatsApp novamente</a>
    <p className="mt-3 text-sm text-gray-600">Se o WhatsApp não abrir, use o botão acima. Seu pedido já está salvo e aguarda confirmação. Nenhum pagamento foi realizado.</p>
    <h2 className="mt-8 text-lg font-bold">Resumo da encomenda</h2><ul className="mt-4 space-y-4">{order.items.map(item => <li key={item.id} className="flex gap-3 rounded-xl bg-pink-50 p-3"><img src={assetUrl(item.imageUrl)} alt="" className="h-14 w-14 rounded-lg object-cover" /><div><h3 className="font-bold">{item.quantity}x {item.name}</h3>{item.packageLabel && <p>{item.packageLabel} · {item.quantity} kit(s) de {item.unitsPerPackage ?? 1} unidades — {item.quantity * (item.unitsPerPackage ?? 1)} unidades no total</p>}{Object.entries(item.customizations).map(([label, value]) => <p className="break-words text-sm" key={label}>{label}: {value}</p>)}</div></li>)}</ul><p className="mt-5 font-bold">Valor estimado dos produtos: {formatPrice(order.total)}</p>{order.depositAmount != null && <p className="mt-3 font-bold">Sinal estimado ({order.depositPercent}%): {formatPrice(order.depositAmount)}</p>}<Link to="/catalogo" className="mt-7 inline-flex min-h-11 items-center font-bold text-[#b93857]">Voltar para a loja</Link>
  </div></section>;
}
