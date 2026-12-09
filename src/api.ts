export const API_URL = import.meta.env.VITE_API_URL ?? '/api';
export const assetUrl = (url: string) => (url.startsWith('/catalog/') || url.startsWith('/api/images/')) ? `${API_URL.replace(/\/api\/?$/, '')}${url}` : url;
export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message ?? 'Não foi possível conectar. Tente novamente.');
  return data;
}
