import accessories from '../assets/category-acessorios-watercolor.webp';
import stationery from '../assets/category-papelaria-watercolor.webp';
import decoration from '../assets/category-decoracao-watercolor.webp';

const illustrations: Record<string, string> = {
  acessorios: accessories,
  papelaria: stationery,
  decoracao: decoration,
};

export function CategoryArtwork({ kind, className = '' }: { kind: string; className?: string }) {
  const image = illustrations[kind];
  if (!image) return <svg viewBox="0 0 80 80" fill="#f9dce6" stroke="#a94464" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false"><rect x="15" y="32" width="50" height="35" rx="4" /><path d="M40 32v35m-25-23h50M40 32C12 32 23 9 40 32c17-23 28 0 0 0Z" fill="none" /></svg>;
  return <img src={image} alt="" aria-hidden="true" draggable={false} width={384} height={384} loading="lazy" decoding="async" className={className + ' object-contain'} />;
}
