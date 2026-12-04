import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { BookOpen, Code2, Folder, Award, FileText, ArrowUpRight, X } from "lucide-react";
import { projects, projectDetails, certifications, skillGroups, timeline, aboutText } from "@/data/portfolio";

export function Decorations({area}:{area:"hero"|"workspace"|"contact"}) {
  return <div className={`nb-doodles nb-doodles-${area}`} aria-hidden="true">{Array.from({length:area==="workspace"?8:10},(_,i)=><i key={i}/>)}</div>;
}

export function HeroPortrait() {
  const [loaded,setLoaded] = useState(false);
  useEffect(()=>{const image = new Image(); image.onload=()=>setLoaded(true); image.src="/portrait.webp";},[]);
  return <div className="fw-portrait"><svg className="fw-circle" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#b9a5f4"/></svg>{loaded && <img src="/portrait.webp" alt="Sunny Verma"/>} {!loaded && <span className="fw-monogram" aria-hidden="true">SV.</span>}<svg className="fw-spark" viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M51 8 47 92M9 45 92 54M18 15 80 84M18 83 82 17" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round"/></svg></div>;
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
  const origin = useRef<HTMLElement|null>(null);
  const files = useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    if (!active || !files.current || !origin.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const source = origin.current.getBoundingClientRect();
    const start = {x:source.left+source.width/2,y:source.top+source.height/3};
    const animations = Array.from(files.current.querySelectorAll<HTMLElement>(".fw-file")).map((card,i)=>{
      const rect = card.getBoundingClientRect();
      const tilt = getComputedStyle(card).getPropertyValue("--tilt").trim() || "0deg";
      const dx = start.x-rect.left-rect.width/2;
      const dy = start.y-rect.top-rect.height/2;
      return card.animate([
        { transform: `translate3d(${dx}px,${dy}px,0) scale(.12) rotate(${i%2?18:-18}deg)`, opacity:0 },
        { transform:`translate3d(${dx*.52}px,${dy*.52-36}px,0) scale(.65) rotate(${i%2?8:-8}deg)`,opacity:1,offset:.42 },
        { transform:`translate3d(0,-9px,0) scale(1.015) rotate(${tilt})`,opacity:1,offset:.84 },
        { transform:`translate3d(0,0,0) rotate(${tilt})`,opacity:1 }
      ],{duration:1350,delay:i*110,easing:"cubic-bezier(.25,.55,.25,1)",fill:"backwards"});
    });
    return ()=>animations.forEach(a=>a.cancel());
  },[active]);
  return <section id="work" className="fw-workspace nb-panel">
    <Decorations area="workspace"/>
    <div className="fw-bar"><span className="fw-dots" aria-hidden="true"><i/><i/><i/></span><strong>Portfolio / Files</strong><span>04 folders</span></div>
    <div className="fw-body" id="about">
      <div className="fw-heading"><h2>Explore my work.</h2><p>Explore my AI and machine learning projects, including MediLens, a computer vision and OCR application, and BEST CONTROL, a web development project. Open a folder for my technical skills, education and certifications.</p><nav aria-label="Portfolio reading links" className="fw-reading-links"><a href="/about">About Sunny Verma ↗</a><a href="/projects/medilens">MediLens case study ↗</a><a href="/projects/best-control">BEST CONTROL case study ↗</a></nav></div>
      <div className="fw-grid">{folders.map(f=><button key={f.id} type="button" className={`fw-folder fw-${f.color}`} aria-expanded={active===f.id} aria-controls="fw-contents" onClick={(event)=>{origin.current=event.currentTarget;setActive(active===f.id?null:f.id)}}>
        <span className="fw-tab"/><span className="fw-papers" aria-hidden="true"><i/><i/><i/></span>
        <span className="fw-face"><span className="fw-icon"><f.icon size={30}/></span><span className="fw-count">{f.count}</span><strong>{f.title}</strong><ArrowUpRight className="fw-arrow" size={20}/></span>
      </button>)}</div>
      <div id="fw-contents">{selected && <div className="fw-open" key={selected.id}>
        <header><h3><selected.icon size={22}/> {selected.title}</h3><button type="button" onClick={()=>setActive(null)} aria-label="Close folder"><X size={22}/></button></header>
        <div className="fw-files" ref={files}>
          {active==="learning" && <><article className="fw-file"><BookOpen/><h4>About me</h4><p>{aboutText}</p><a className="fw-page-link" href="/about">Read more about me <ArrowUpRight size={16} aria-hidden="true"/></a></article>{timeline.map(item=><article className="fw-file" key={item.title}><FileText/><h4>{item.title}</h4><p>{item.meta} · {item.when}</p></article>)}</>}
          {active==="toolkit" && skillGroups.map(group=><article className="fw-file" key={group.title}><Code2/><h4>{group.title}</h4><p>{group.items.join(" · ")}</p></article>)}
          {active==="projects" && projects.map((p,i)=><article className="fw-file fw-project-file" key={p.id}><Folder/><p className="nb-kicker">{p.category} / {p.year}</p><h4>{p.name}</h4><p>{p.description}</p><p className="nb-tech">{p.tech.join(" · ")}</p><a className="fw-page-link fw-project-page-link" href={`/projects/${p.id}`} aria-label={`Open ${p.name} project page`}>View project details <ArrowUpRight size={16} aria-hidden="true"/></a>{projectDetails[i] && i<2 && <details><summary>Technical details</summary><ul>{projectDetails[i].points.map(point=><li key={point}>{point}</li>)}</ul></details>}{(p.githubUrl||p.projectUrl)&&<a className="fw-external-project" href={p.projectUrl||p.githubUrl} target="_blank" rel="noreferrer">{p.projectUrl ? "Live project ↗" : "Source code ↗"}</a>}</article>)}
          {active==="certificates" && certifications.map(cert=><article className="fw-file" key={cert.place}><Award/><h4>{cert.event}</h4><p>{cert.where} · {cert.date}</p><p>{cert.built}</p></article>)}
        </div>
      </div>}</div>
    </div>
  </section>;
}
