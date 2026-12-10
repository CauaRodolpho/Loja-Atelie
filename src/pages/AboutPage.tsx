import { ArrowRight, Gift, Heart, MessageCircle, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import { InstagramIcon } from '../components/InstagramIcon';
import { WhatsAppContact } from '../components/WhatsAppContact';
import atelier from '../assets/sobre.webp';

const steps = [
  { Icon: MessageCircle, title: 'Você conta sua ideia', description: 'Conversamos sobre o que você imaginou, para quem é o presente e o que torna esse momento especial.' },
  { Icon: Palette, title: 'A gente combina os detalhes', description: 'Cores, personalização e acabamento: escolhemos juntos os detalhes que vão deixar a peça com a sua cara.' },
  { Icon: Gift, title: 'A Ana prepara com carinho', description: 'Da criação à embalagem, cada etapa recebe atenção para que sua lembrança carregue um significado especial.' },
];

export function AboutPage() {
  return <div className="bg-[#fff9fa]">
    <section aria-labelledby="about-title" className="page-container grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
      <div className="max-w-xl">
        <p className="mb-4 font-handwritten text-2xl text-[#a33750]">Sobre nós</p>
        <h1 id="about-title" className="font-serif text-4xl leading-[1.12] tracking-tight text-[#651b36] sm:text-5xl">Feito pelas mãos da Ana,<span className="mt-3 block font-handwritten text-[1.1em] leading-[1.08] tracking-normal text-[#ac3d60]">pensado com carinho para você.</span></h1>
        <h2 className="mb-4 mt-8 flex items-center gap-2 text-xl font-bold text-[#651b36]">Oi, eu sou a Ana! <Heart size={20} strokeWidth={1.5} className="text-[#b93857]" aria-hidden="true" /></h2>
        <div className="space-y-4 text-base leading-relaxed text-[#714d5a]">
          <p>Sou quem cria e prepara as peças da AnaCraft. Cada encomenda passa pelas minhas mãos, desde a escolha dos detalhes até a embalagem.</p>
          <p>Gosto de transformar suas ideias em lembranças que tenham significado — para presentear alguém querido ou guardar um momento especial.</p>
        </div>
        <p className="mt-6 font-handwritten text-3xl text-[#a33750]">Com carinho, Ana</p>
      </div>
      <figure className="mx-auto w-full max-w-lg">
        <div className="relative rounded-t-[40%] rounded-b-3xl border border-[#efdae0] bg-[#f9e8ee] p-2 sm:p-3">
          <img src={atelier} alt="Composição ilustrativa do universo AnaCraft, com papelaria, laços e presentes em um ateliê rosa." width={1000} height={667} className="aspect-[4/5] w-full rounded-t-[40%] rounded-b-2xl object-cover" />
          <div className="absolute -bottom-4 right-4 flex max-w-[220px] items-center gap-3 rounded-2xl border border-pink-100 bg-white px-4 py-3 shadow-sm sm:right-6"><Heart className="h-7 w-7 shrink-0 text-[#b93857]" strokeWidth={1.3} aria-hidden="true" /><span className="font-handwritten text-xl leading-tight text-[#8f3553]">Do primeiro detalhe<br />ao último laço.</span></div>
        </div>
        <figcaption className="mt-8 text-center text-sm text-[#886b75]">Um pouquinho do universo AnaCraft</figcaption>
      </figure>
    </section>

    <section aria-labelledby="about-process" className="page-container pb-12 sm:pb-20">
      <div className="mb-8 text-center"><p className="font-handwritten text-2xl text-[#a33750]">Assim nasce um mimo</p><h2 id="about-process" className="mx-auto mt-2 max-w-2xl font-serif text-3xl leading-tight text-[#651b36] sm:text-4xl">Do seu jeitinho, do começo ao fim.</h2></div>
      <ol className="grid gap-4 md:grid-cols-3 sm:gap-6">{steps.map(({ Icon, title, description }, index) => <li key={title} className="rounded-3xl border border-[#efdae0] bg-white p-6 sm:p-8"><div className="mb-5 flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fbeaf0] text-[#a33750]"><Icon size={24} strokeWidth={1.4} aria-hidden="true" /></span><span className="font-handwritten text-3xl text-[#b39257]" aria-hidden="true">0{index + 1}</span></div><h3 className="text-lg font-bold leading-snug text-[#651b36]">{title}</h3><p className="mt-3 text-sm leading-relaxed text-[#714d5a]">{description}</p></li>)}</ol>
    </section>

    <section aria-labelledby="about-contact" className="page-container pb-6 sm:pb-12">
      <div className="rounded-[2rem] border border-[#efd3dd] bg-[#fbeaf0] px-5 py-9 text-center sm:px-10 sm:py-12"><Heart size={27} strokeWidth={1.3} className="mx-auto mb-4 text-[#b93857]" aria-hidden="true" /><h2 id="about-contact" className="mx-auto max-w-xl font-serif text-3xl leading-tight text-[#651b36] sm:text-4xl">Vamos criar uma lembrança especial?</h2><p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#714d5a]">Conte sua ideia. Vou adorar conhecer o que você imaginou.</p><div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row"><WhatsAppContact className="w-full rounded-full bg-[#b93857] px-6 py-3 text-sm font-bold text-white hover:bg-[#982d47] sm:w-auto" /><Link to="/catalogo" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#b93857] px-6 py-3 text-sm font-bold text-[#a33750] hover:bg-white/60 sm:w-auto">Explorar o catálogo <ArrowRight size={17} aria-hidden="true" /></Link></div><a href="https://www.instagram.com/atelie_anacraft/" target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-[#8f3553] hover:underline"><InstagramIcon className="h-4 w-4" />Bastidores e novidades no Instagram</a></div>
    </section>
  </div>;
}
