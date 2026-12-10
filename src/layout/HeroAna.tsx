import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Heart, Pause, Play } from 'lucide-react';
import artwork from '../assets/hero-ana-reference.webp';
import keychains from '../assets/hero-ana-keychains-v2.jpg';
import packaging from '../assets/hero-ana-packaging-v2.jpg';
import './hero-ana.css';

const slides = [
  { image: artwork, alt: 'Ana no ateliê com chaveiros, presentes e peças personalizadas.', eyebrow: 'Feito à mão, do seu jeitinho', title: 'Seu carinho, transformado em presente.', description: 'Chaveiros, lembranças e personalizados para guardar momentos especiais.', button: 'Escolher meu presente' },
  { image: keychains, alt: 'Ana mostrando os detalhes de um chaveiro personalizado com espelho.', eyebrow: 'Pequenos detalhes, grandes lembranças', title: 'Um pedacinho de você em cada detalhe.', description: 'Cores, ideias e lembranças que ganham forma em um presente com a sua personalidade.', button: 'Encontrar meu personalizado' },
  { image: packaging, alt: 'Ana preparando uma caixa de presente com laço rosa no ateliê.', eyebrow: 'Da AnaCraft até você', title: 'Preparado com carinho, feito para encantar.', description: 'Da criação à embalagem, cada detalhe recebe cuidado para tornar sua encomenda especial.', button: 'Escolher meu mimo' },
];

/** Experimental carousel; the production carousel remains in Hero.tsx. */
export function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const touch = useRef<{ x: number; y: number } | null>(null);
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
    if (paused || hovered || focused || touching || reducedMotion) return;
    const timer = window.setInterval(() => setCurrent(value => (value + 1) % slides.length), 8000);
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, touching, reducedMotion, current]);
  useEffect(() => () => { pending.current++; }, []);
  const cancelSwipe = () => { touch.current = null; setTouching(false); };
  const startSwipe = (event: TouchEvent<HTMLElement>) => {
    if (event.touches.length !== 1 || (event.target as Element).closest('a, button')) { cancelSwipe(); return; }
    touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    setTouching(true);
  };
  const endSwipe = (event: TouchEvent<HTMLElement>) => {
    const start = touch.current;
    cancelSwipe();
    if (!start || event.touches.length || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) goTo(current + (dx < 0 ? 1 : -1));
  };
  const slide = slides[current];
  return <section className="ana-hero" aria-label="Destaques do ateliê" aria-roledescription="carrossel"
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false); }}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    onTouchStart={startSwipe} onTouchMove={event => { if (event.touches.length !== 1) cancelSwipe(); }} onTouchEnd={endSwipe} onTouchCancel={cancelSwipe}>
    <div className="ana-hero-art">
      {slides.map((item, index) => <img key={item.image} ref={element => { images.current[index] = element; }} src={item.image} alt={index === current ? item.alt : ''} aria-hidden={index !== current} className={index === current ? 'is-active' : ''} width={2022} height={778} fetchPriority={index === 0 ? 'high' : 'low'} />)}
    </div>
    <div className="ana-hero-inner">
      <div className="ana-hero-copy" key={current}>
        <p className="ana-hero-eyebrow">{slide.eyebrow} <Heart size={30} strokeWidth={1.5} aria-hidden="true" /></p>
        <h1>{slide.title}</h1>
        <p className="ana-hero-description">{slide.description}</p>
        <div className="ana-hero-actions">
          <Link to="/catalogo" className="ana-hero-primary">{slide.button}</Link>
          <Link to="/sobre" className="ana-hero-secondary">Conhecer o ateliê</Link>
        </div>
      </div>
    </div>
    <div className="ana-hero-controls" role="group" aria-label="Controles dos destaques">
      <button type="button" aria-label="Destaque anterior" onClick={() => goTo(current - 1)}><ChevronLeft size={20} aria-hidden="true" /></button>
      {slides.map((item, index) => <button type="button" key={item.image} aria-label={'Mostrar destaque ' + (index + 1)} aria-current={index === current ? 'true' : undefined} onClick={() => goTo(index)}><span className="ana-hero-dot" /></button>)}
      <button type="button" aria-label="Próximo destaque" onClick={() => goTo(current + 1)}><ChevronRight size={20} aria-hidden="true" /></button>
      {!reducedMotion && <button type="button" aria-label={paused ? 'Reproduzir destaques' : 'Pausar destaques'} onClick={() => setPaused(value => !value)}>{paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}</button>}
    </div>
  </section>;
}
