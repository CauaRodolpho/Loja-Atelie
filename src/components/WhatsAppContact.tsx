import { MessageCircle } from 'lucide-react';
import { useCatalog } from '../hooks/useCatalog';

export function WhatsAppContact({ className = '' }: { className?: string }) {
  const { settings } = useCatalog();
  const phone = settings?.whatsapp.replace(/\D/g, '') ?? '';
  if (!/^\d{10,15}$/.test(phone)) return null;
  return <a href={'https://wa.me/' + phone} target="_blank" rel="noreferrer" className={'inline-flex min-h-11 items-center justify-center gap-2 ' + className}><MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />Entre em contato</a>;
}
