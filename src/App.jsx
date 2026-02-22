import { useState, useEffect, useRef, useCallback } from 'react';
import GalaxyCanvas from './components/GalaxyCanvas';
import ParticleField from './effects/ParticleField';
import ConfettiBurst from './effects/ConfettiBurst';
import Hero from './sections/Hero';
import Movies from './sections/Movies';
import Episodes from './sections/Episodes';
import Characters from './sections/Characters';
import Footer from './sections/Footer';

const NAV_ITEMS = [
  { id: 'hero', label: '🏠 Home' },
  { id: 'movies', label: '🎬 Movies' },
  { id: 'episodes', label: '📺 Episodes' },
  { id: 'characters', label: '🎭 Characters' },
  { id: 'footer', label: '📡 Contact' },
];

export default function App() {
  const [gravityInverted, setGravityInverted] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [navOpen, setNavOpen] = useState(false);

  const sectionRefs = {
    hero: useRef(null),
    movies: useRef(null),
    episodes: useRef(null),
    characters: useRef(null),
    footer: useRef(null),
  };

  // Scroll-based section detection + confetti burst on section change
  const prevSection = useRef('hero');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id && id !== prevSection.current) {
              setActiveSection(id);
              setConfettiTrigger(v => v + 1);
              prevSection.current = id;
            }
          }
        });
      },
      { threshold: 0.4 }
    );
    Object.values(sectionRefs).forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setNavOpen(false);
  }, []);

  // Toggle all float animation directions
  const handleGravityToggle = () => {
    setGravityInverted(v => !v);
    setConfettiTrigger(v => v + 1);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Background layers */}
      <div className="stars-layer" />
      <GalaxyCanvas />
      <ParticleField />
      <ConfettiBurst trigger={confettiTrigger} />

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.85rem 2rem',
        background: 'rgba(8,0,21,0.7)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,230,0,0.15)',
      }}>
        {/* Logo */}
        <div
          onClick={() => scrollTo('hero')}
          style={{
            fontFamily: 'Bangers, cursive',
            fontSize: '1.5rem',
            letterSpacing: '0.06em',
            cursor: 'pointer',
            background: 'linear-gradient(135deg, #FFE600, #FF3C9A)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 8px rgba(255,230,0,0.5))',
          }}
        >
          🚀 SHINCHAN WORLD
        </div>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                background: activeSection === item.id ? 'rgba(255,230,0,0.15)' : 'transparent',
                border: activeSection === item.id ? '1px solid rgba(255,230,0,0.4)' : '1px solid transparent',
                color: activeSection === item.id ? '#FFE600' : '#aaa',
                padding: '0.4rem 0.9rem',
                borderRadius: '20px',
                cursor: 'pointer',
                fontFamily: 'Nunito, sans-serif',
                fontSize: '0.85rem',
                fontWeight: 700,
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
            >
              {item.label}
            </button>
          ))}

          {/* Gravity Toggle */}
          <button
            onClick={handleGravityToggle}
            className="gravity-btn"
            style={{ marginLeft: '0.5rem', padding: '0.4rem 1rem', fontSize: '0.85rem' }}
            title="Flip gravity direction"
          >
            {gravityInverted ? '⬇️ Gravity' : '⬆️ Gravity'}
          </button>
        </div>
      </nav>

      {/* Music Toggle Button */}
      <button
        className="music-btn"
        onClick={() => setMusicOn(v => !v)}
        title={musicOn ? 'Mute background music' : 'Play background music'}
        aria-label="Toggle background music"
      >
        {musicOn ? '🔊' : '🔇'}
      </button>

      {/* Scrollable Sections */}
      <div style={{ position: 'relative', zIndex: 10, paddingTop: '60px' }}>
        <section id="hero" ref={sectionRefs.hero}>
          <Hero onEnter={() => scrollTo('movies')} />
        </section>

        <section id="movies" ref={sectionRefs.movies}>
          <Movies />
        </section>

        <section id="episodes" ref={sectionRefs.episodes}>
          <Episodes gravityInverted={gravityInverted} />
        </section>

        <section id="characters" ref={sectionRefs.characters}>
          <Characters />
        </section>

        <section id="footer" ref={sectionRefs.footer}>
          <Footer />
        </section>
      </div>

      {/* Gravity inversion: root-level class toggling */}
      <style>{`
        ${gravityInverted ? `
          .animate-float { animation-name: floatYInv !important; }
          .shinchan-char { animation-name: floatY !important; }
          .episode-bubble { animation-name: floatYInv !important; }
          .cta-btn { animation-name: floatYInv !important; }
        ` : ''}
      `}</style>
    </div>
  );
}
