import { useState } from "react";
import { BookOpen, Code2, Folder, Award, FileText, ArrowUpRight, X } from "lucide-react";
import { projects, projectDetails, certifications, skillGroups, timeline, aboutText } from "@/data/portfolio";

export function HeroPortrait() {
  const [missing,setMissing] = useState(false);
  return <div className="fw-portrait"><div className="fw-circle"/>{!missing && <img src="/portrait.webp" alt="Sunny Verma" onError={()=>setMissing(true)}/>} {missing && <span className="fw-monogram" aria-hidden="true">SV.</span>}<span className="fw-spark" aria-hidden="true">✳</span></div>;
}

const folders = [
  {id:"learning",title:"Learning & Research",icon:BookOpen,color:"yellow",count:"Education & interests"},
  {id:"toolkit",title:"AI/ML Toolkit",icon:Code2,color:"mint",count:skillGroups.length+" skill groups"},
  {id:"projects",title:"Projects",icon:Folder,color:"pink",count:projects.length+" projects"},
  {id:"certificates",title:"Certificates",icon:Award,color:"purple",count:certifications.length+" credentials"},
] as const;
type FolderId = typeof folders[number]["id"];
export function FolderWorkspace() {
  const [active,setActive] = useState<FolderId|null>(null);
  const selected = folders.find(f=>f.id===active);
  return <section id="work" className="fw-workspace nb-panel">
    <div className="fw-bar"><span className="fw-dots" aria-hidden="true"><i/><i/><i/></span><strong>Portfolio / Files</strong><span>04 folders</span></div>
    <div className="fw-body" id="about">
      <div className="fw-heading"><h2>Explore my work.</h2><p>Open a folder to discover what's inside.</p></div>
      <div className="fw-grid">{folders.map(f=><button key={f.id} type="button" className={`fw-folder fw-${f.color}`} aria-expanded={active===f.id} aria-controls="fw-contents" onClick={()=>setActive(active===f.id?null:f.id)}>
        <span className="fw-tab"/><span className="fw-papers" aria-hidden="true"><i/><i/><i/></span>
        <span className="fw-face"><span className="fw-icon"><f.icon size={30}/></span><span className="fw-count">{f.count}</span><strong>{f.title}</strong><ArrowUpRight className="fw-arrow" size={20}/></span>
      </button>)}</div>
      <div id="fw-contents">{selected && <div className="fw-open" key={selected.id}>
        <header><h3><selected.icon size={22}/> {selected.title}</h3><button type="button" onClick={()=>setActive(null)} aria-label="Close folder"><X size={22}/></button></header>
        <div className="fw-files">
          {active==="learning" && <><article className="fw-file"><BookOpen/><h4>About me</h4><p>{aboutText}</p></article>{timeline.map(item=><article className="fw-file" key={item.title}><FileText/><h4>{item.title}</h4><p>{item.meta} · {item.when}</p></article>)}</>}
          {active==="toolkit" && skillGroups.map(group=><article className="fw-file" key={group.title}><Code2/><h4>{group.title}</h4><p>{group.items.join(" · ")}</p></article>)}
          {active==="projects" && projects.map((p,i)=><article className="fw-file" key={p.id}><Folder/><p className="nb-kicker">{p.category} / {p.year}</p><h4>{p.name}</h4><p>{p.description}</p><p className="nb-tech">{p.tech.join(" · ")}</p>{projectDetails[i] && i<2 && <details><summary>Technical details</summary><ul>{projectDetails[i].points.map(point=><li key={point}>{point}</li>)}</ul></details>}{(p.githubUrl||p.projectUrl)&&<a href={p.projectUrl||p.githubUrl} target="_blank" rel="noreferrer">View project ↗</a>}</article>)}
          {active==="certificates" && certifications.map(cert=><article className="fw-file" key={cert.place}><Award/><h4>{cert.event}</h4><p>{cert.where} · {cert.date}</p><p>{cert.built}</p></article>)}
        </div>
      </div>}</div>
    </div>
  </section>;
}
