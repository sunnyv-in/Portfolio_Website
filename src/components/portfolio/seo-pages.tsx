import type { ReactNode } from "react";
import { profile, projects, projectDetails } from "@/data/portfolio";
import "./seo-pages.css";

const base = "https://sv.sunnyv-in.workers.dev";
export function pageHead(path: string, title: string, description: string) {
  const url = base + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "Sunny Verma" },
      { property: "og:image", content: base + "/portrait.webp" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: base + "/portrait.webp" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function ReadingPage({ label, title, intro, children }: { label: string; title: string; intro: string; children: ReactNode }) {
  return <div className="sv-reading">
    <header className="sv-reading-header">
      <a className="sv-reading-logo" href="/" aria-label="Sunny Verma home">SV.</a>
      <nav aria-label="Main navigation"><a href="/#work">Work</a><a href="/about">About</a><a href="/#contact">Contact</a></nav>
      <a className="sv-reading-button" href="/resume.pdf">Résumé ↗</a>
    </header>
    <main id="main">
      <section className="sv-reading-hero"><p className="sv-reading-kicker">{label}</p><h1>{title}</h1><p>{intro}</p></section>
      <div className="sv-reading-content">{children}</div>
      <nav aria-label="Related portfolio pages" className="sv-reading-related">
        <a href="/">← Portfolio home</a><a href="/about">About Sunny Verma</a><a href="/projects/medilens">MediLens</a><a href="/projects/best-control">BEST CONTROL</a>
      </nav>
    </main>
    <footer>© {new Date().getFullYear()} {profile.name} · <a href="/#contact">Get in touch ↗</a></footer>
  </div>;
}

const explanations = {
  medilens: {
    purpose: "MediLens explores how computer vision, optical character recognition (OCR) and generative AI can turn medicine-label images into structured information. It is an AI application integration project, rather than a model-training project.",
    workflow: "The workflow combines image input, OpenCV preprocessing, EasyOCR text extraction and Gemini AI interpretation. The Flask application brings those stages together and presents the extracted information in a more readable form.",
    learning: "The project demonstrates image preprocessing, OCR integration, AI-assisted information extraction and the challenge of presenting uncertain results responsibly.",
    limitation: "This project is not a substitute for professional medical advice. OCR and AI output may be inaccurate; medicine identity and safety information should be independently verified.",
  },
  "best-control": {
    purpose: "BEST CONTROL is a content-management and business website project for a transformer manufacturing business. It addresses the need to organize product information and company media into a manageable website.",
    workflow: "The project uses React and TypeScript for its web interface, Tailwind CSS for styling and Supabase for data management. The content-management features support product editing, image uploads, categories and galleries.",
    learning: "The project demonstrates practical interface design, structured business content, database-backed applications and the relationship between an administration workflow and a public-facing site.",
    limitation: "This case study describes the documented project scope. No public demo, performance metrics or client outcomes are claimed.",
  },
};

export function ProjectReadingPage({ id }: { id: "medilens" | "best-control" }) {
  const project = projects.find(item => item.id === id)!;
  const detail = projectDetails[id === "medilens" ? 0 : 1];
  const story = explanations[id];
  return <ReadingPage label={project.category + " / " + project.year} title={project.name} intro={project.description}>
    <section><h2>Project overview</h2><p>{story.purpose}</p><p>Developer: <a href="/about">{profile.name}</a> · {project.year}</p></section>
    <section><h2>Technical approach</h2><p>{story.workflow}</p><ul>{detail.points.map(point => <li key={point}>{point}</li>)}</ul></section>
    <section><h2>Technology stack</h2><ul className="sv-reading-tags">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul></section>
    <section><h2>What this project demonstrates</h2><p>{story.learning}</p><p>{story.limitation}</p>{project.githubUrl && <a href={project.githubUrl}>Source code ↗</a>}{project.projectUrl && <a href={project.projectUrl}>Live project ↗</a>}</section>
  </ReadingPage>;
}

/** Compact detail pages for the remaining projects, based on the existing portfolio data. */
export function SmallProjectPage({ id }: { id: string }) {
  const project = projects.find(item => item.id === id)!;
  return <ReadingPage label={project.category + " / " + project.year} title={project.name} intro={project.description}>
    <section><h2>Project overview</h2><p>{project.description}</p><p>Developer: <a href="/about">{profile.name}</a> · {project.year}</p><p>Role: {project.role}</p></section>
    <section><h2>Technology stack</h2><ul className="sv-reading-tags">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
    {project.githubUrl && <p><a href={project.githubUrl}>Source code ↗</a></p>}{project.projectUrl && <p><a href={project.projectUrl}>Live project ↗</a></p>}</section>
    <section><h2>Explore more projects</h2><ul>{projects.filter(item => item.id !== id).map(item => <li key={item.id}><a href={`/projects/${item.id}`}>{item.name} ↗</a></li>)}</ul></section>
  </ReadingPage>;
}
export function smallProjectHead(id: string) {
  const project = projects.find(item => item.id === id)!;
  return pageHead("/projects/" + id, project.name + " | Sunny Verma", project.description);
}
