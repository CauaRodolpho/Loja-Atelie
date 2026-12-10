import { ArrowRight, CheckCircle2, Gift, Heart, MessageCircle, Palette, Scissors, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { InstagramIcon } from '../components/InstagramIcon';
import { WhatsAppContact } from '../components/WhatsAppContact';
import atelier from '../assets/sobre.webp';

const qualities = [
  { Icon: Scissors, title: 'Criação Exclusiva', description: 'Desenvolvemos layouts sob medida para datas comemorativas, eventos empresariais e festas especiais.' },
  { Icon: Gift, title: 'Unboxing Inesquecível', description: 'Embalagens preparadas para encantar logo no primeiro olhar, prontas para presentear.' },
  { Icon: ShieldCheck, title: 'Insumos de Luxo', description: 'Utilização de papéis de alta gramatura, acrílicos premium e estampas em altíssima definição.' },
];
const steps = [
  { Icon: MessageCircle, title: 'Você conta sua ideia', description: 'Conversamos sobre o que você imaginou.' },
  { Icon: Palette, title: 'Combinamos os detalhes', description: 'Escolhemos cores, personalização e acabamento.' },
  { Icon: Heart, title: 'Eu preparo com carinho', description: 'Da criação da peça até o último laço.' },
];

export function AboutPage() {
  return <div className="bg-gradient-to-b from-pink-50/40 via-white to-pink-50/30 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
    <div className="mx-auto flex max-w-5xl flex-col gap-10 sm:gap-12">
      <section aria-labelledby="about-title" className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-pink-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#b93857]"><Sparkles size={14} className="text-[#c59c50]" aria-hidden="true" />Inspiração & Essência</span>
        <h1 id="about-title" className="flex items-center justify-center gap-3 font-handwritten text-4xl leading-tight text-[#651b36] sm:text-5xl">Ateliê AnaCraft <Heart size={25} strokeWidth={1.5} className="shrink-0 text-[#d56282]" aria-hidden="true" /></h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#714d5a]">Transformando momentos especiais em lembranças inesquecíveis através da papelaria personalizada, mimos e presentes afetivos.</p>
        <p className="font-handwritten text-2xl text-[#a33750]">Feito pelas mãos da Ana, pensado com carinho para você.</p>
      </section>

      <section aria-labelledby="ana-story" className="grid items-center gap-7 rounded-3xl border border-pink-100/80 bg-white p-5 shadow-lg shadow-[#651b3610] sm:p-8 lg:grid-cols-2 lg:gap-9">
        <div>
          <h2 id="ana-story" className="flex items-center gap-2 text-xl font-bold text-[#651b36] sm:text-2xl">Feito à mão com afeto <Heart size={20} className="shrink-0 fill-[#ee87a1] text-[#ee87a1]" aria-hidden="true" /></h2>
          <p className="mb-3 mt-5 text-lg font-bold text-[#a33750]">Oi, eu sou a Ana!</p>
          <div className="space-y-4 text-sm leading-relaxed text-[#714d5a] sm:text-base"><p>Sou quem cria e prepara as peças da AnaCraft. Cada encomenda passa pelas minhas mãos, desde a escolha dos detalhes até a embalagem.</p><p>Gosto de transformar suas ideias em lembranças que tenham significado — para presentear alguém querido ou guardar um momento especial.</p></div>
          <p className="mt-4 font-handwritten text-2xl text-[#a33750]">Com carinho, Ana</p>
          <div className="mt-5 grid gap-3 min-[400px]:grid-cols-2">{['Aprovação da arte', 'Cuidado em cada detalhe'].map(label => <span key={label} className="flex min-h-11 items-center gap-2 rounded-2xl border border-pink-100 bg-pink-50/60 px-3 py-2 text-xs font-semibold text-[#714d5a]"><CheckCircle2 size={15} className="shrink-0 text-[#b93857]" aria-hidden="true" />{label}</span>)}</div>
        </div>
        <figure className="relative overflow-hidden rounded-2xl border border-pink-100 bg-pink-50 lg:self-stretch"><img src={atelier} alt="Composição ilustrativa do universo AnaCraft, com papelaria, laços e presentes em um ateliê rosa." width={1000} height={667} className="h-72 w-full object-cover sm:h-80 lg:h-full lg:min-h-96" /><div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#532038b3] to-transparent p-4 pt-12"><figcaption className="text-xs font-semibold text-white">Um pouquinho do universo AnaCraft</figcaption><a href="https://www.instagram.com/atelie_anacraft/" target="_blank" rel="noreferrer" aria-label="Visitar Instagram da AnaCraft" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#b93857] hover:bg-pink-50"><InstagramIcon className="h-5 w-5" /></a></div></figure>
      </section>

      <section aria-label="O cuidado em nossas criações" className="grid gap-5 sm:grid-cols-3">{qualities.map(({ Icon, title, description }) => <article key={title} className="flex flex-col items-center gap-3 rounded-3xl border border-pink-100 bg-white p-6 text-center shadow-sm"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-50 text-[#b93857]"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span><h2 className="text-base font-bold text-[#651b36]">{title}</h2><p className="text-xs leading-relaxed text-[#714d5a]">{description}</p></article>)}</section>

      <section aria-labelledby="about-process" className="rounded-3xl border border-pink-100 bg-pink-50/40 px-5 py-7 sm:px-8"><h2 id="about-process" className="mb-6 text-center font-handwritten text-3xl text-[#a33750]">Do seu jeitinho, do começo ao fim</h2><ol className="grid gap-6 md:grid-cols-3">{steps.map(({ Icon, title, description }, index) => <li key={title} className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-pink-100 bg-white font-handwritten text-xl text-[#b39257]" aria-hidden="true">0{index + 1}</span><div><h3 className="flex items-center gap-2 text-sm font-bold text-[#651b36]"><Icon size={15} strokeWidth={1.5} aria-hidden="true" />{title}</h3><p className="mt-2 text-xs leading-relaxed text-[#714d5a]">{description}</p></div></li>)}</ol></section>

      <section aria-labelledby="about-contact" className="rounded-3xl bg-gradient-to-r from-[#d94773] to-[#cb347c] p-6 text-white shadow-lg shadow-pink-200/40 sm:p-10"><div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-lg"><h2 id="about-contact" className="text-xl font-extrabold sm:text-2xl">Vamos criar uma lembrança especial?</h2><p className="mt-3 text-sm leading-relaxed">Conte sua ideia. Vou adorar conhecer o que você imaginou.</p><p className="mt-2 text-sm leading-relaxed">E acompanhe <strong>@atelie_anacraft</strong> para ver os bastidores, novidades e um pouquinho do nosso carinho em cada criação.</p></div><div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:max-w-sm lg:justify-end"><WhatsAppContact className="rounded-full bg-white px-6 py-3 text-xs font-bold text-[#a33750] hover:bg-pink-50" /><a href="https://www.instagram.com/atelie_anacraft/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/70 px-6 py-3 text-xs font-bold text-white hover:bg-white/15"><InstagramIcon className="h-4 w-4" />Siga no Instagram</a><Link to="/catalogo" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/70 px-6 py-3 text-xs font-bold text-white hover:bg-white/15">Explorar o catálogo <ArrowRight size={15} aria-hidden="true" /></Link></div></div></section>
    </div>
  </div>;
}
