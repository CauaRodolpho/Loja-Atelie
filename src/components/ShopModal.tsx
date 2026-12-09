import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useDialog } from '../hooks/useDialog';
export function ShopModal({ open, onClose, title, subtitle, id, icon, count, children }: {
  open: boolean; onClose: () => void; title: string; subtitle: string; id: string;
  icon: ReactNode; count: number; children: ReactNode;
}) {
  const ref = useDialog(open, onClose);
  if (!open) return null;
  return createPortal(<div className="shop-overlay">
    <div className="shop-backdrop" onClick={onClose} aria-hidden="true" />
    <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} aria-describedby={id + '-description'} tabIndex={-1} className="shop-modal">
      <header className="shop-modal-header">
        <span className="shop-icon-badge" aria-hidden="true">{icon}</span>
        <div className="min-w-0 flex-1"><div className="flex items-center gap-3"><h2 id={id} className="text-xl sm:text-2xl font-extrabold">{title}</h2><span className="shop-count">{count}</span></div><p id={id + '-description'} className="mt-1 text-sm text-gray-600">{subtitle}</p></div>
        <button className="shop-icon-button" onClick={onClose} aria-label={'Fechar ' + title.toLowerCase()}><X aria-hidden="true" size={22} /></button>
      </header>{children}
    </div>
  </div>, document.body);
}
