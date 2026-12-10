import type { Product } from '../types';

/** Prioritizes Ana's selection, then fills remaining spaces across categories. */
export function selectFeaturedProducts(products: Product[], limit = 6) {
  const selected = products.filter(product => product.isFeatured).slice(0, limit);
  const chosen = new Set(selected.map(product => product.productId));
  const groups = [...new Set(products.map(product => product.category))].map(category => products.filter(product => product.category === category && !chosen.has(product.productId)));
  for (let round = 0; selected.length < limit && groups.some(group => round < group.length); round++) {
    for (const group of groups) {
      const product = group[round];
      if (product && !chosen.has(product.productId) && selected.length < limit) { selected.push(product); chosen.add(product.productId); }
    }
  }
  return selected;
}
