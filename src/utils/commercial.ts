import type { CartItem, ProductPackage } from '../types';
import { formatPrice } from './format';
export const packagePrice = (pack: ProductPackage) => pack.salePrice ?? pack.price;
export const linePrice = (item: CartItem) => item.unitPrice ?? (item.package ? packagePrice(item.package) : item.product.price);
export const quantityDescription = (item: CartItem) => item.package ? item.quantity + ' kit(s) de ' + item.package.units + ' unidades — ' + item.quantity * item.package.units + ' unidades no total' : item.quantity + ' unidade(s)';
export const estimateDeposit = (total: number, percent: number) => Math.round(Math.round(total * 100) * Math.round(percent * 100) / 10000) / 100;
export const paymentText = (text: string, percent: number, amount: number) => text.replaceAll('{percentual}', String(percent)).replaceAll('{sinal}', formatPrice(amount));
