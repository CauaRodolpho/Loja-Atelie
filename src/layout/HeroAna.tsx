import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import artwork from '../assets/hero-ana-reference.webp';
import './hero-ana.css';

/** Experimental hero. The existing carousel remains in Hero.tsx. */
export function Hero() {
  return <section className="ana-hero" aria-labelledby="ana-hero-title">
    <div className="ana-hero-art">
      <img src={artwork} alt="Ana em seu ateliê, com uma caneca personalizada, chaveiros e presentes feitos com carinho." width={2022} height={778} fetchPriority="high" />
    </div>
    <div className="ana-hero-inner">
      <div className="ana-hero-copy">
        <p className="ana-hero-eyebrow">Feito à mão, do seu jeitinho <Heart size={30} strokeWidth={1.5} aria-hidden="true" /></p>
        <h1 id="ana-hero-title">Seu carinho,<br />transformado em presente.</h1>
        <p className="ana-hero-description">Canecas, chaveiros e personalizados para guardar momentos especiais.</p>
        <div className="ana-hero-actions">
          <Link to="/catalogo" className="ana-hero-primary">Escolher meu presente</Link>
          <Link to="/sobre" className="ana-hero-secondary">Conhecer o ateliê</Link>
        </div>
      </div>
    </div>
  </section>;
}
