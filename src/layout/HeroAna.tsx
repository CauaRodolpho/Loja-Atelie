import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import artwork from '../assets/hero-ana-reference.webp';
import keychains from '../assets/hero-ana-keychains-v2.jpg';
import packaging from '../assets/hero-ana-packaging-v2.jpg';
import './hero-ana.css';

const slides = [
  { image: artwork, alt: 'Ana no ateliê com chaveiros, presentes e peças personalizadas.', eyebrow: 'Da Ana, com carinho para você', title: 'Tem carinho', accent: 'em cada detalhe.', description: 'Para quem você ama, um mimo cheio de significado. Feito com calma, cuidado e um pouquinho de você.', button: 'Escolher um mimo' },
  { image: keychains, alt: 'Ana mostrando os detalhes de um chaveiro personalizado com espelho.', eyebrow: 'Do seu jeitinho, feito com amor', title: 'Pequenos mimos,', accent: 'grandes sentimentos.', description: 'Uma cor, um nome, uma lembrança… a gente transforma seus detalhes em algo especial para levar sempre pertinho.', button: 'Criar uma lembrança' },
  { image: packaging, alt: 'Ana preparando uma caixa de presente com laço rosa no ateliê.', eyebrow: 'Um laço, um cuidado, um sorriso', title: 'Da nossa mão', accent: 'para o seu coração.', description: 'Cada peça vai com um pedacinho do nosso carinho. Da primeira ideia ao último laço, tudo é preparado para fazer alguém sorrir.', button: 'Encontrar meu presente' },
];

/** Experimental carousel; the production carousel remains in Hero.tsx. */
export function Hero() {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const touch = useRef<{ x: number; y: number; id: number } | null>(null);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const pending = useRef(0);
  const goTo = (index: number) => {
    const next = (index + slides.length) % slides.length;
    const request = ++pending.current;
    const image = images.current[next];
    const show = () => { if (pending.current === request) setCurrent(next); };
    if (image?.complete && image.naturalWidth) show();
    else void image?.decode().then(show, () => undefined);
  };
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReducedMotion(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    if (hovered || focused || touching || reducedMotion) return;
    const timer = window.setInterval(() => setCurrent(value => (value + 1) % slides.length), 8000);
    return () => window.clearInterval(timer);
  }, [hovered, focused, touching, reducedMotion, current]);
  useEffect(() => {
    const requests = pending;
    document.documentElement.classList.add('ana-hero-page');
    return () => { document.documentElement.classList.remove('ana-hero-page'); requests.current++; };
  }, []);
  const cancelSwipe = () => { touch.current = null; setTouching(false); };
  const startSwipe = (event: PointerEvent<HTMLElement>) => {
    if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest('a, button, input, textarea, select')) { cancelSwipe(); return; }
    touch.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    setTouching(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    if (event.pointerType === 'mouse') event.preventDefault();
  };
  const endSwipe = (event: PointerEvent<HTMLElement>) => {
    const start = touch.current;
    cancelSwipe();
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) goTo(current + (dx < 0 ? 1 : -1));
  };
  const slide = slides[current];
  return <section className="ana-hero" aria-label="Destaques do ateliê" aria-roledescription="carrossel"
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false); }}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={cancelSwipe} onLostPointerCapture={cancelSwipe}>
    <div className="ana-hero-art">
      {slides.map((item, index) => <img key={item.image} ref={element => { images.current[index] = element; }} src={item.image} draggable={false} alt={index === current ? item.alt : ''} aria-hidden={index !== current} className={index === current ? 'is-active' : ''} width={2022} height={778} fetchPriority={index === 0 ? 'high' : 'low'} />)}
    </div>
    <div className="ana-hero-inner">
      <div className="ana-hero-copy" key={current}>
        <p className="ana-hero-eyebrow">{slide.eyebrow} <Heart size={30} strokeWidth={1.5} aria-hidden="true" /></p>
        <h1>{slide.title}<span>{slide.accent}</span></h1>
        <p className="ana-hero-description">{slide.description}</p>
        <div className="ana-hero-actions">
          <Link to="/catalogo" className="ana-hero-primary">{slide.button}</Link>
          <Link to="/sobre" className="ana-hero-secondary">Conhecer o ateliê</Link>
        </div>
      </div>
    </div>
    <div className="ana-hero-controls" role="group" aria-label="Controles dos destaques">
      {slides.map((item, index) => <button type="button" key={item.image} aria-label={'Mostrar destaque ' + (index + 1)} aria-current={index === current ? 'true' : undefined} onClick={() => goTo(index)}><span className="ana-hero-dot" /></button>)}
    </div>
  </section>;
}
