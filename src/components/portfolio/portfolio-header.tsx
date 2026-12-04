import "../../routes/bento.css";

/** Shared portfolio navigation; home anchors stay local and inner pages link back home. */
export function PortfolioHeader({ home = false }: { home?: boolean }) {
  return <header className="nb-header">
      <a className="nb-logo" href={home ? "#top" : "/"} aria-label="Sunny Verma home">SV<span>.</span></a>
      <nav className="nb-nav" aria-label="Main navigation"><a href={home ? "#work" : "/#work"}><span aria-hidden="true">01</span> Work</a><a href="/about"><span aria-hidden="true">02</span> About</a><a href={home ? "#contact" : "/#contact"}><span aria-hidden="true">03</span> Contact</a></nav>
      <a className="nb-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé ↗</a>
    </header>;
}
