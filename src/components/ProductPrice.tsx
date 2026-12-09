import type { Product } from '../types';
import { formatPrice } from '../utils/format';
export function ProductPrice({ product }: { product: Product }) {
  const offer = product.salePrice != null && (product.regularPrice ?? product.price) > product.price;
  return <span className="inline-flex flex-wrap items-baseline gap-2">{offer && <><span className="rounded-full bg-pink-100 px-2 py-1 text-xs font-bold text-[#a12d49]">Oferta</span><del className="text-sm font-normal text-gray-500">{formatPrice(product.regularPrice ?? product.price)}</del></>}<span className="font-extrabold text-[#b93857]">{formatPrice(product.price)}</span></span>;
}
