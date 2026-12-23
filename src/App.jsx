import { ArrowUpRight, Github } from 'lucide-react';

const meteors = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: (i * 47 + 9) % 100,
  delay: (i * 1.17) % 13,
  duration: 5 + ((i * 7) % 7),
  length: 70 + ((i * 19) % 100),
}));

export default function App() {
  return (
    <main className="landing">
      <div className="space" aria-hidden="true">
        <div className="stars" />
        {meteors.map((meteor) => (
          <span className="meteor" key={meteor.id} style={{
            '--left': `${meteor.left}%`,
            '--delay': `${meteor.delay}s`,
            '--duration': `${meteor.duration}s`,
            '--length': `${meteor.length}px`,
          }} />
        ))}
        <div className="horizon-glow" />
      </div>

      <header className="topbar">
        <a className="brand-mark" href="/" aria-label="Nightfall home">
          <span className="brand-orbit" /><span>N</span>
        </a>
        <nav className="top-actions" aria-label="Main navigation">
          <a href="#about">ABOUT <ArrowUpRight size={13} /></a>
          <a href="https://github.com/Nightfall-Devs/nightfall-1.0.0" target="_blank" rel="noreferrer">
            GITHUB <ArrowUpRight size={13} />
          </a>
          <a className="github-icon" href="https://github.com/Nightfall-Devs/nightfall-1.0.0" target="_blank" rel="noreferrer" aria-label="GitHub repository">
            <Github size={17} strokeWidth={1.7} />
          </a>
        </nav>
      </header>

      <section className="hero" aria-label="Nightfall">
        <div className="hero-kicker"><span /> THE NEXT CHAPTER BEGINS <span /></div>
        <h1>Nightfall<span className="period">.</span></h1>
        <p className="hero-subtitle">A little further beyond the ordinary.</p>
        <div className="hero-rule"><span /></div>
        <p className="coordinates">34° N&nbsp; · &nbsp;INTO THE UNKNOWN</p>
      </section>

      <footer className="bottombar">
        <span className="copyright">© NIGHTFALL 2026</span>
        <span className="footer-version">VERSION 1.0.0</span>
      </footer>
    </main>
  );
}