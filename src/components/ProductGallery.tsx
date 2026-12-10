import { useState } from 'react';
import type { Product } from '../types';
export function ProductGallery({ product }: { product: Product }) {
  const [selected, setSelected] = useState(0);
  const images = [...new Set([product.imageUrl, ...(product.galleryImages ?? [])].filter(Boolean))];
  const current = Math.min(selected, images.length - 1);
  return <div>
    <img src={images[current]} alt={product.name + (current ? ' — foto ' + (current + 1) : '')} width={800} height={800} className="w-full aspect-square max-h-[520px] object-cover rounded-2xl" />
    {images.length > 1 && <div className="flex flex-wrap gap-3 p-3 sm:p-4" role="group" aria-label="Fotos do produto">{images.map((url, index) => <button type="button" key={url} onClick={() => setSelected(index)} aria-label={'Ver foto ' + (index + 1) + ' de ' + product.name} aria-pressed={current === index} className={'h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-xl border-2 p-0.5 transition-colors ' + (current === index ? 'border-[#b93857] bg-white' : 'border-transparent hover:border-pink-200')}><img src={url} alt="" loading="lazy" width={80} height={80} className="h-full w-full rounded-lg object-cover" /></button>)}</div>}
  </div>;
}
