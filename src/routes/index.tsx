import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { profile, projects, certifications } from "@/data/portfolio";
import "./bento.css";
import { FolderWorkspace, HeroPortrait } from "@/components/portfolio/folder-workspace";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: `${profile.name} — AI/ML Developer` },
    { name: "description", content: profile.intro },
    { property: "og:title", content: `${profile.name} — Portfolio` },
    { property: "og:description", content: profile.intro },
    { property: "og:type", content: "website" },
  ] }),
  component: Index,
});

function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setStatus("");
    const form = event.currentTarget;
    const fields = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fields.get("name"), email: fields.get("email"), message: fields.get("message") }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Could not send message.");
      form.reset();
      setStatus("Thanks! Your message has been sent.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not send message. Please try again.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return <form className="nb-form" onSubmit={submit}>
    <label>Name<input name="name" autoComplete="name" required disabled={busy}/></label>
    <label>Email<input name="email" type="email" autoComplete="email" required disabled={busy}/></label>
    <label>Message<textarea name="message" rows={4} required disabled={busy}/></label>
    <button className="nb-button nb-primary" disabled={busy} type="submit">{busy ? "Sending…" : "Send message ↗"}</button>
    <p role="status" aria-live="polite">{status}</p>
  </form>;
}

function Index() {
  return <div className="nb-page" id="top">
    <a className="nb-skip" href="#main">Skip to content</a>
    <header className="nb-header">
      <a className="nb-logo" href="#top" aria-label="Sunny Verma home">SV<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <a className="nb-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé ↗</a>
    </header>
    <main id="main" className="nb-main"><div className="nb-doodles" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i}/>)}</div>
      <section className="nb-hero nb-hero-final" aria-label="Introduction">
        <div className="nb-panel nb-intro">
          <p className="nb-kicker">PORTFOLIO / DELHI, INDIA</p><span className="nb-hero-star" aria-hidden="true">✳</span>
          <h1>Sunny<br/>Verma<span>.</span></h1>
          <p className="nb-role">{profile.role} <span aria-hidden="true">↗</span></p>
          <p className="nb-copy">{profile.intro}</p>
          <div className="nb-actions"><a className="nb-button nb-primary" href="#work">Explore work ↘</a><a className="nb-button" href="#contact">Get in touch ↗</a></div>
        </div>
        <HeroPortrait />
        <div className="nb-hero-stats">
          <a href="#work" className="nb-stat nb-stat-mint"><span className="nb-avatar-sticker" aria-hidden="true"/><strong>{String(projects.length).padStart(2,"0")}</strong><span>Projects</span><span className="nb-stat-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M3 6h7l2 3h9v11H3z"/><path d="M3 9h9"/></svg></span></a>
          <a href="#work" className="nb-stat nb-stat-pink"><strong>{String(certifications.length).padStart(2,"0")}</strong><span>Credentials</span><span className="nb-stat-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8 14-3 8 5-2 2 2 2-2 5 2-3-8"/></svg></span></a>
          <div className="nb-stat nb-stat-location"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg> Delhi, India</div>
        </div>
      </section>
      <FolderWorkspace />
      <section id="contact" className="nb-section nb-panel nb-contact">
        <div><p className="nb-kicker">03 / CONTACT</p><h2>Let's build<br/>something.</h2><p>Open to opportunities, collaborations and conversations about technology.</p><div className="nb-social">{profile.links.map(link=><a key={link.label} href={link.href} target={link.label==="Email"?undefined:"_blank"} rel="noreferrer">{link.label} ↗</a>)}</div></div>
        <ContactForm/>
      </section>
    </main>
    <footer className="nb-footer"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">Back to top ↑</a></footer>
  </div>;
}
