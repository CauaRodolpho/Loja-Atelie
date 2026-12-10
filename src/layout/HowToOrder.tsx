import { Heart, MessageCircle, Palette, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  { Icon: ShoppingBag, title: 'Escolha seu mimo', description: 'Explore o catálogo e coloque suas peças favoritas na sacola de encomendas.' },
  { Icon: Palette, title: 'Deixe do seu jeitinho', description: 'Escolha as opções disponíveis na peça. Fotos e referências podem ser combinadas com a Ana.' },
  { Icon: MessageCircle, title: 'Combine com a Ana', description: 'Revise e envie sua encomenda. O pedido fica registrado e você segue para o WhatsApp para acertar os detalhes.' },
];

export function HowToOrder() {
  return <section id="como-encomendar" aria-labelledby="how-to-order-title" className="page-container pb-12 pt-4 sm:pb-20 sm:pt-8">
    <div className="rounded-[2rem] border border-pink-100 bg-white/80 p-5 sm:p-10">
      <div className="mx-auto mb-8 max-w-xl text-center"><p className="font-handwritten text-2xl text-[#a33750]">Sua ideia, nosso carinho</p><h2 id="how-to-order-title" className="mt-1 font-handwritten text-4xl font-bold text-[#651b36] sm:text-5xl">Como encomendar</h2><p className="mt-3 text-sm leading-relaxed text-[#714d5a]">Um caminho simples para criar uma lembrança especial.</p></div>
      <ol className="grid gap-6 md:grid-cols-3">{steps.map(({ Icon, title, description }, index) => <li key={title} className="rounded-3xl bg-[#fff5f8] p-5 sm:p-6"><div className="mb-4 flex items-center justify-between"><Icon className="h-7 w-7 text-[#b93857]" strokeWidth={1.4} aria-hidden="true" /><span className="font-handwritten text-2xl text-[#b39257]" aria-hidden="true">0{index + 1}</span></div><h3 className="text-base font-bold text-[#651b36]">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#714d5a]">{description}</p></li>)}</ol>
      <div className="mt-7 flex flex-col items-center gap-4 text-center"><p className="flex items-center gap-2 text-sm text-[#714d5a]"><Heart size={17} className="shrink-0 text-[#b93857]" aria-hidden="true" />Valores, prazo e entrega são confirmados na conversa.</p><Link to="/catalogo" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#b93857] px-6 py-3 text-sm font-bold text-white hover:bg-[#982d47]">Escolher meu mimo</Link></div>
    </div>
  </section>;
}
