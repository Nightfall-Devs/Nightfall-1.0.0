import { ArrowUpRight, Github } from 'lucide-react';

const meteors = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: (i * 47 + 9) % 100,
  delay: (i * 1.37) % 13,
  duration: 5 + ((i * 7) % 7),
  length: 70 + ((i * 19) % 100),
}));

export default function App() {
  return (
    <main className="landing">
      <div className="space" aria-hidden="true">
        <div className="stars" />
        {meteors.map((meteor) => (
          <span
            className="meteor"
            key={meteor.id}
            style={{
              '--left': `${meteor.left}%`,
              '--delay': `${meteor.delay}s`,
              '--duration': `${meteor.duration}s`,
              '--length': `${meteor.length}px`,
            }}
          />
        ))}
        <div className="horizon-glow" />
      </div>

      <header className="topbar">
        <a className="brand-mark" href="/" aria-label="Nightfall home">
          <span className="brand-orbit" />
          <span>N</span>
        </a>
        <div className="edition">
          <span>EST. MMXXVI</span>
          <i />
          <span>VERSION 1.0.0</span>
        </div>
        <a className="github-link" href="https://github.com/Nightfall-Devs/nightfall-1.0.0" target="_blank" rel="noreferrer" aria-label="Nightfall on GitHub">
          <Github size={17} strokeWidth={1.7} />
        </a>
      </header>

      <section className="hero" aria-label="Nightfall">
        <div className="hero-kicker"><span /> THE NEXT CHAPTER BEGINS <span /></div>
        <h1>Nightfall<span className="period">.</span></h1>
        <p className="hero-subtitle">A little further beyond the ordinary.</p>
        <div className="hero-rule"><span /></div>
        <p className="coordinates">34° N&nbsp; · &nbsp;INTO THE UNKNOWN</p>
      </section>

      <footer className="bottombar">
        <div className="footer-note"><span className="status-dot" /> ALL SYSTEMS NOMINAL</div>
        <nav className="footer-actions" aria-label="Main navigation">
          <a href="#about">ABOUT <ArrowUpRight size={13} /></a>
          <a href="https://github.com/Nightfall-Devs/nightfall-1.0.0" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13} /></a>
        </nav>
        <span className="copyright">© NIGHTFALL 2026</span>
      </footer>
    </main>
  );
}