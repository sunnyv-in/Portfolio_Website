import { createFileRoute } from "@tanstack/react-router";
import { ReadingPage, pageHead } from "@/components/portfolio/seo-pages";
import { profile, aboutText, timeline, skillGroups, certifications, stackIntro, interests, projects } from "@/data/portfolio";

export const Route = createFileRoute("/about")({
  head: () => pageHead("/about", "About Sunny Verma | AI/ML Developer & B.Tech Student", "Meet Sunny Verma, a B.Tech CS-AIML student at IIMT University based in Delhi, India. Explore Python, computer vision, web development skills and credentials."),
  component: AboutPage,
});

function AboutPage() {
  return <ReadingPage label="ABOUT / DELHI, INDIA" title="About Sunny Verma" intro={aboutText}>
    <section><h2>Background and education</h2><img className="sv-reading-portrait" src="/portrait.webp" alt="Sunny Verma" width="180" height="180" /><p>I am studying Computer Science with a specialization in Artificial Intelligence and Machine Learning at IIMT University, Greater Noida. My focus is on turning ideas into working software.</p><ul>{timeline.map(item => <li key={item.title}><strong>{item.title}</strong> — {item.meta} · {item.when}</li>)}</ul></section>
    <section><h2>Technical skills</h2><p>{stackIntro}</p>{skillGroups.map(group => <div key={group.title}><h3>{group.title}</h3><p>{group.items.join(" · ")}</p></div>)}</section>
    <section><h2>Projects and interests</h2><p>My projects include <a href="/projects/medilens">MediLens, an AI medicine analysis application</a>, and <a href="/projects/best-control">BEST CONTROL, a CMS and business website</a>.</p><p>{interests.join(" · ")}</p><h3>All projects</h3><ul>{projects.map(project => <li key={project.id}><a href={`/projects/${project.id}`}>{project.name} ↗</a> — {project.description}</li>)}</ul></section>
    <section><h2>Certifications</h2><ul>{certifications.map(cert => <li key={cert.place}><strong>{cert.event}</strong> — {cert.where}, {cert.date}. {cert.built}.</li>)}</ul></section>
    <section><h2>Connect with me</h2><p>{profile.availability}. Explore my public profiles or <a href="/#contact">contact me</a>.</p><ul className="sv-reading-tags">{profile.links.filter(link => link.label !== "Email").map(link => <li key={link.label}><a href={link.href}>{link.label} ↗</a></li>)}</ul></section>
  </ReadingPage>;
}
