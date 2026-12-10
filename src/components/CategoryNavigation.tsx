import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Flower2, Gift, KeyRound, NotebookPen, Sparkles } from 'lucide-react';
import { useCatalog } from '../hooks/useCatalog';

const details = {
  acessorios: { Icon: KeyRound, description: 'Pequenos mimos para levar com você' },
  papelaria: { Icon: NotebookPen, description: 'Carinho que ganha forma no papel' },
  decoracao: { Icon: Flower2, description: 'Detalhes para deixar tudo mais seu' },
} as const;

export function CategoryNavigation({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate: () => void }) {
  const { categories } = useCatalog();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    const resize = () => setOpen(false);
    const media = window.matchMedia('(min-width: 1280px)');
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    media.addEventListener('change', resize);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); media.removeEventListener('change', resize); };
  }, [open]);
  const navigate = () => { setOpen(false); onNavigate(); };
  return <div ref={root} className={mobile ? 'col-span-2' : 'relative'} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <button ref={button} type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(value => !value)} className={'flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-pink-50 hover:text-[#b93857] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b93857] ' + (mobile ? 'w-full justify-between' : '')}>
      Categorias <ChevronDown size={15} strokeWidth={1.5} aria-hidden="true" className={open ? 'rotate-180' : ''} />
    </button>
    {open && <div id={panelId} className={mobile ? 'mt-1 rounded-2xl border border-pink-100 bg-pink-50/40 p-3' : 'absolute left-1/2 top-full z-50 mt-3 w-[680px] -translate-x-1/2 rounded-3xl border border-pink-100 bg-white p-6 shadow-xl shadow-[#651b3610]'}>
      {!mobile && <p className="mb-4 font-handwritten text-2xl text-[#a33750]">Um carinho para cada momento</p>}
      <ul className={mobile ? 'grid gap-1' : 'grid grid-cols-3 gap-3'}>
        {categories.map(category => {
          const detail = details[category.slug as keyof typeof details];
          const Icon = detail?.Icon ?? Sparkles;
          return <li key={category.id}><Link to={'/catalogo?cat=' + encodeURIComponent(category.slug)} onClick={navigate} className={'group flex min-h-14 gap-3 rounded-2xl p-3 text-gray-800 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-[#b93857] ' + (mobile ? 'items-center' : 'h-full flex-col items-start')}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fbeaf0] text-[#a33750]"><Icon size={21} strokeWidth={1.5} aria-hidden="true" /></span>
            <span><span className="block text-sm font-bold group-hover:text-[#a33750]">{category.name}</span><span className="mt-1 block text-xs leading-relaxed text-gray-600">{detail?.description ?? 'Presentes feitos do seu jeitinho'}</span></span>
          </Link></li>;
        })}
      </ul>
      <Link to="/catalogo" onClick={navigate} className="mt-3 flex min-h-11 items-center justify-between gap-3 border-t border-pink-100 px-3 pt-3 text-sm font-bold text-[#a33750] hover:underline focus-visible:outline-2 focus-visible:outline-[#b93857]"><span className="flex items-center gap-2"><Gift size={17} strokeWidth={1.5} aria-hidden="true" />Ver todo o catálogo</span><ArrowRight size={17} aria-hidden="true" /></Link>
    </div>}
  </div>;
}
