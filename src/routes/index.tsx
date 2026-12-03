import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { profile, projects, projectDetails, certifications, skillGroups, timeline, aboutText } from "@/data/portfolio";
import "./bento.css";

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
    <main id="main" className="nb-main">
      <section className="nb-hero" aria-label="Introduction">
        <div className="nb-panel nb-intro">
          <p className="nb-kicker">PORTFOLIO / DELHI, INDIA</p>
          <h1>Sunny<br/>Verma<span>.</span></h1>
          <p className="nb-role">{profile.role}</p>
          <p className="nb-copy">{profile.intro}</p>
          <div className="nb-actions"><a className="nb-button nb-primary" href="#work">Explore work ↘</a><a className="nb-button" href="#contact">Get in touch ↗</a></div>
        </div>
        <div className="nb-side">
          <div className="nb-panel nb-available"><p className="nb-kicker">CURRENT STATUS</p><span className="nb-dot" aria-hidden="true"/><h2>{profile.availability}</h2><p>{profile.tagline}</p></div>
          <div className="nb-panel nb-numbers"><div><strong>{String(projects.length).padStart(2,"0")}</strong><span>Projects</span></div><div><strong>{String(certifications.length).padStart(2,"0")}</strong><span>Credentials</span></div></div>
        </div>
      </section>
      <section id="work" className="nb-section">
        <div className="nb-heading"><div><p className="nb-kicker">01 / PROJECTS</p><h2>Selected work.</h2></div><a href={profile.links[0].href} target="_blank" rel="noreferrer">GitHub ↗</a></div>
        <div className="nb-projects">{projects.slice(0,2).map((project,index)=><article key={project.id} className="nb-panel nb-project">
          <img src={project.image} alt={project.name + " project artwork"} loading="lazy" width={640} height={360}/>
          <div className="nb-project-body"><p className="nb-kicker">{project.category} / {project.year}</p><h3>{project.name}</h3><p>{project.description}</p><p className="nb-tech">{project.tech.join(" · ")}</p>
          <details><summary>Project details</summary><ul>{projectDetails[index]?.points.map(point=><li key={point}>{point}</li>)}</ul></details>
          {(project.projectUrl || project.githubUrl) && <a href={project.projectUrl || project.githubUrl} target="_blank" rel="noreferrer">View project ↗</a>}</div>
        </article>)}</div>
        <details className="nb-panel nb-archive"><summary>More projects ({projects.length-2})</summary><div className="nb-archive-grid">{projects.slice(2).map(project=><article key={project.id}><h3>{project.name}</h3><p>{project.description}</p><p className="nb-tech">{project.tech.join(" · ")} / {project.year}</p>{(project.projectUrl || project.githubUrl) && <a href={project.projectUrl || project.githubUrl} target="_blank" rel="noreferrer">View project ↗</a>}</article>)}</div></details>
      </section>
      <section id="about" className="nb-section">
        <div className="nb-heading"><div><p className="nb-kicker">02 / PROFILE</p><h2>About & skills.</h2></div></div>
        <div className="nb-about-grid">
          <article className="nb-panel nb-about"><h3>Learning by building.</h3><p>{aboutText}</p><h4>Education</h4>{timeline.map(item=><div className="nb-education" key={item.title}><strong>{item.title}</strong><span>{item.meta} · {item.when}</span></div>)}</article>
          <article className="nb-panel nb-skills"><h3>Toolkit.</h3>{skillGroups.map(group=><div className="nb-skill" key={group.title}><h4>{group.title}</h4><p>{group.items.join(" · ")}</p></div>)}</article>
        </div>
        <details className="nb-panel nb-archive"><summary>Certifications ({certifications.length})</summary><div className="nb-archive-grid">{certifications.map(item=><article key={item.place}><h3>{item.event}</h3><p>{item.where} · {item.date}</p><p>{item.built}</p></article>)}</div></details>
      </section>
      <section id="contact" className="nb-section nb-panel nb-contact">
        <div><p className="nb-kicker">03 / CONTACT</p><h2>Let's build<br/>something.</h2><p>Open to opportunities, collaborations and conversations about technology.</p><div className="nb-social">{profile.links.map(link=><a key={link.label} href={link.href} target={link.label==="Email"?undefined:"_blank"} rel="noreferrer">{link.label} ↗</a>)}</div></div>
        <ContactForm/>
      </section>
    </main>
    <footer className="nb-footer"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">Back to top ↑</a></footer>
  </div>;
}
