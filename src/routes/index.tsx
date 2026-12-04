import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { profile, projects, certifications } from "@/data/portfolio";
import "./bento.css";
import { FolderWorkspace, HeroPortrait, Decorations } from "@/components/portfolio/folder-workspace";

const siteUrl = "https://sv.sunnyv-in.workers.dev/";
const seoTitle = "Sunny Verma | AI/ML Developer in Delhi, India";
const seoDescription = "B.Tech AI & Machine Learning student in Delhi building AI and web applications with Python, OpenCV, Flask and Gemini AI. Explore MediLens, projects and skills.";
const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  name: seoTitle,
  description: seoDescription,
  mainEntity: {
    "@type": "Person",
    "@id": siteUrl + "#person",
    name: profile.name,
    url: siteUrl,
    image: siteUrl + "portrait.webp",
    description: seoDescription,
    jobTitle: profile.role,
    affiliation: { "@type": "CollegeOrUniversity", name: "IIMT University" },
    sameAs: profile.links.map(link => link.href).filter(href => href.startsWith("https://")),
    knowsAbout: ["Artificial Intelligence", "Machine Learning", "Computer Vision", "Python", "Flask", "OpenCV", "Web Development"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": siteUrl + "#website",
  url: siteUrl,
  name: "Sunny Verma",
  alternateName: ["SunnyV", "Sunny Verma Portfolio"],
  publisher: { "@id": siteUrl + "#person" },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seoTitle },
      { name: "google-site-verification", content: "CSWEA8KQu3qzq31T0d3ut9HEzHDJiDOSBfOcgoJosqw" },
      { name: "description", content: seoDescription },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: seoTitle },
      { property: "og:description", content: seoDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:site_name", content: "Sunny Verma" },
      { property: "og:image", content: siteUrl + "portrait.webp" },
      { property: "og:image:alt", content: "Portrait of Sunny Verma" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: seoTitle },
      { name: "twitter:description", content: seoDescription },
      { name: "twitter:image", content: siteUrl + "portrait.webp" },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
  }),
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
    <label><span className="nb-field-label">Name</span><input name="name" placeholder="Name" autoComplete="name" required disabled={busy}/></label>
    <label><span className="nb-field-label">Email</span><input name="email" placeholder="Email" type="email" autoComplete="email" required disabled={busy}/></label>
    <label><span className="nb-field-label">Your message</span><textarea name="message" placeholder="Your message" rows={4} required disabled={busy}/></label>
    <button className="nb-button nb-primary" disabled={busy} type="submit">{busy ? "Sending…" : "Send message ↗"}</button>
    <p role="status" aria-live="polite">{status}</p>
  </form>;
}

function Index() {
  return <div className="nb-page" id="top">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([websiteSchema, profileSchema]).replace(/</g, "\\u003c") }} />
    <a className="nb-skip" href="#main">Skip to content</a>
    <header className="nb-header">
      <a className="nb-logo" href="#top" aria-label="Sunny Verma home">SV<span>.</span></a>
      <nav className="nb-nav" aria-label="Main navigation"><a href="#work"><span aria-hidden="true">01</span> Work</a><a href="/about"><span aria-hidden="true">02</span> About</a><a href="#contact"><span aria-hidden="true">03</span> Contact</a></nav>
      <a className="nb-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé ↗</a>
    </header>
    <main id="main" className="nb-main">
      <section className="nb-hero nb-hero-final" aria-label="Introduction">
        <Decorations area="hero" />
        <div className="nb-panel nb-intro">
          <h1><span className="nb-name-line">Sunny<svg className="nb-name-rays" viewBox="0 0 70 78" fill="none" aria-hidden="true"><path d="M9 34 20 9M28 48 54 28M37 66 64 62" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round"/></svg></span><br/>Verma<span>.</span></h1>
          <p className="nb-role">{profile.role} <span aria-hidden="true">↗</span></p>
          <p className="nb-copy">{profile.intro}</p>
          <div className="nb-actions"><a className="nb-button nb-primary" href="#work">Explore work ↘</a><a className="nb-button" href="#contact">Get in touch ↗</a></div>
        </div>
        <HeroPortrait />
        <div className="nb-hero-stats">
          <a href="#work" className="nb-stat nb-stat-mint"><span className="nb-avatar-sticker" aria-hidden="true"><img className="nb-avatar-image" src="/avatar-new.png" alt="" onError={(event)=>{if (!event.currentTarget.src.endsWith("/avatar-peek.webp")) event.currentTarget.src="/avatar-peek.webp"; else event.currentTarget.style.visibility="hidden";}}/><svg className="nb-avatar-rays" viewBox="0 0 42 54" fill="none"><path d="m31 8 7 13M10 21l17 9M5 41l18 1" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg></span><strong>{String(projects.length).padStart(2,"0")}</strong><span>Projects</span><span className="nb-stat-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M3 6h7l2 3h9v11H3z"/><path d="M3 9h9"/></svg></span></a>
          <a href="#work" className="nb-stat nb-stat-pink"><strong>{String(certifications.length).padStart(2,"0")}</strong><span>Credentials</span><span className="nb-stat-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8 14-3 8 5-2 2 2 2-2 5 2-3-8"/></svg></span></a>
          <div className="nb-stat nb-stat-location"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg> Delhi, India</div>
        </div>
      </section>
      <FolderWorkspace />
      <section id="contact" className="nb-section nb-panel nb-contact">
        <Decorations area="contact" />
        <div className="nb-contact-left">
          <p className="nb-kicker">03 / CONTACT</p>
          <h2>Get in touch.</h2>
          <p>Open to opportunities, collaborations and conversations about technology.</p>
          <ContactForm/>
        </div>
        <div className="nb-contact-links">
          <a className="nb-contact-tile nb-email-tile" href={`mailto:${profile.email}`}><strong>Email me</strong><span>{profile.email}</span><span className="nb-tile-arrow" aria-hidden="true">↗</span></a>
          <a className="nb-contact-tile nb-phone-tile" href={`tel:${profile.phone.replace(/\s/g,"")}`}><strong>Call me</strong><span>{profile.phone}</span><span className="nb-tile-arrow" aria-hidden="true">↗</span></a>
          {profile.links.filter(link=>link.label!=="Email").map(link=><a key={link.label} className={`nb-contact-tile nb-social-tile nb-social-${link.label.toLowerCase()}`} href={link.href} target="_blank" rel="noreferrer"><strong>{link.label}</strong><span aria-hidden="true">↗</span></a>)}
        </div>
      </section>
    </main>
    <footer className="nb-footer"><span>© {new Date().getFullYear()} {profile.name} <span className="nb-footer-rights">· All rights reserved</span></span><a className="nb-footer-top" href="#top">Back to top ↑</a></footer>
  </div>;
}
