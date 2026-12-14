/* Public homepage: render the same JSON files edited in /admin/. No HTML injection. */
(function(){
"use strict";
function safeHref(v){if(typeof v!=="string")return "";const s=v.trim();if(/^#[A-Za-z0-9_-]+$/.test(s))return s;if(/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(s))return s;if(/^https:\/\//i.test(s)){try{const u=new URL(s);return u.protocol==="https:"&&!u.username&&!u.password?s:"";}catch{return "";}}return /^(?:assets\/[a-zA-Z0-9_./-]+|[a-z0-9_-]+\.html(?:#[a-zA-Z0-9_-]+)?)$/.test(s)&&!s.includes("..")?s:"";}
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined&&text!==null)e.textContent=String(text);if(cls)e.className=cls;return e;}
function add(parent,tag,text,cls){const e=node(tag,text,cls);parent.append(e);return e;}
function link(parent,label,href,cls){const s=safeHref(href);if(!s||!label)return;const a=add(parent,"a",label,cls);a.href=s;return a;}
function list(parent,items,cls){const ul=add(parent,"ul",null,cls);for(const item of items||[])if(item)add(ul,"li",item);return ul;}
function section(parent,id,title){const s=add(parent,"section",null,"section wrap");s.id=id;const h=add(s,"div",null,"section-head");add(h,"h2",title);return s;}
function sorted(items){return [...(items||[])].filter(x=>x.visible!==false).sort((a,b)=>(a.order||0)-(b.order||0));}
function renderPortfolio(data,main,nav,{preview=false}={}){
 const {site,projects,experience,press}=data;
 const o=site.owner||{},ed=experience.education||{};const shown=k=>site.visibility?.[k]!==false;
 const root=node("div");
 const intro=add(root,"section",null,"intro wrap recruiter-intro");
 add(intro,"p",o.headline,"intro-eyebrow");add(intro,"h1",o.name);if(o.tagline)add(intro,"p",o.tagline,"intro-tagline");add(intro,"p",o.bio,"lede");add(intro,"p",o.availability,"intro-availability");
 const actions=add(intro,"ul",null,"recruiter-actions");const resume=safeHref(site.resume?.pdf);
 if(resume)link(add(actions,"li"),"View resume (PDF)",resume,"recruiter-action recruiter-action--primary");
 for(const c of site.contacts||[])if(/email|linkedin/i.test(c.label))link(add(actions,"li"),c.label,c.href,"recruiter-action");
 const ex=section(root,"experience","Engineering experience and education");ex.className+=" recruiter-experience";
 const roles=add(ex,"ol",null,"roles compact-roles");
 function role(r){const li=add(roles,"li");add(li,"p",r.dates,"role-when");const body=add(li,"div");add(body,"h3",r.role);add(body,"p",[r.org,r.location].filter(Boolean).join(" · "),"org");for(const b of r.bullets||[])add(body,"p",b);}
 sorted(experience.experience).forEach(role);
 const li=add(roles,"li");add(li,"p",ed.expected,"role-when");const body=add(li,"div");add(body,"h3",ed.degree);add(body,"p",[ed.school,ed.location].filter(Boolean).join(" · "),"org");add(body,"p",(ed.honors||[]).join(" · "));
 
 if(o.skills?.length){const d=add(ex,"details",null,"recruiter-details");d.open=true;add(d,"summary","Technical skills and certification");add(d,"p",o.skills.join(" · "));}
 const work=section(root,"work","Selected engineering projects");
 const f=projects.featured||{};const art=add(work,"article",null,"feature engineering-feature");
 if(f.image&&safeHref(f.image)){const figure=add(art,"figure",null,"feature-media");const img=add(figure,"img");img.src=safeHref(f.image);img.alt=f.imageAlt||"";img.decoding="async";img.loading="lazy";if(f.imageCaption)add(figure,"figcaption",f.imageCaption);}
 else art.className+=" feature--text";
 const details=add(art,"div",null,"feature-content");add(details,"p",f.eyebrow,"meta");add(details,"h3",f.title);add(details,"p",f.summary);
 if(f.metrics?.length){const dl=add(details,"dl",null,"facts feature-metrics");for(const m of f.metrics){const d=add(dl,"div");add(d,"dt",m.label);add(d,"dd",m.value);}}
 const projectLinks=add(details,"ul",null,"project-links");if(f.href&&f.href!=="#work")link(add(projectLinks,"li"),"Read the engineering case study",f.href,"more");
 if(shown("models"))link(add(projectLinks,"li"),"Browse interactive CAD models","models.html","more");
 if(shown("documents"))for(const d of site.documents||[])if(d.visible!==false&&d.id==="heat-sink-report")link(add(projectLinks,"li"),"Open full heat sink report (PDF)",d.href,"more");
 if(f.visible===false)art.remove();
 add(work,"h3","Additional engineering work","subhead");
 const ul=add(work,"ul",null,"work-list");
 for(const p of sorted(projects.projects)){const li=add(ul,"li");const head=add(li,"div");add(head,"h3",p.title);add(head,"p",[p.context,p.dates].filter(Boolean).join(" · "),"meta");const b=add(li,"div",null,"body");add(b,"p",p.summary);if(p.tags?.length)add(b,"p",p.tags.join(" · "),"meta");if(p.image&&safeHref(p.image)){const img=add(b,"img");img.src=safeHref(p.image);img.alt=p.imageAlt||"";img.loading="lazy";}if(p.href)link(b,"Project details",p.href,"more");else add(b,"p","Detailed case study not published.","meta");}
 const lead=section(root,"leadership","Leadership and service");const leadList=add(lead,"ul",null,"work-list");for(const r of sorted(experience.leadership)){const li=add(leadList,"li");const head=add(li,"div");add(head,"h3",r.org);add(head,"p",[r.role,r.dates].filter(Boolean).join(" · "),"meta");const b=add(li,"div",null,"body");for(const t of r.bullets||[])add(b,"p",t);}
 {const sec=section(root,"press","Press and writing");const ul=add(sec,"ul",null,"press");for(const p of sorted(press.items)){const li=add(ul,"li");const h=add(li,"h3");if(!link(h,p.title,p.href))h.textContent=p.title;add(li,"p",[p.org,p.date].filter(Boolean).join(" · "),"meta");add(li,"p",p.summary);}}
 const support=add(root,"section",null,"section wrap");support.id="resources";const sh=add(support,"div",null,"section-head");add(sh,"h2","Scholarship and student resources");const sp=add(support,"p");link(sp,"Education, leadership and service","scholarship-profile.html");add(sp,"span"," · ");link(sp,"Official funding resources for students","funding-resources.html");
 const docs=section(root,"documents","Documents and technical reports");const dl=add(docs,"ul",null,"work-list");for(const d of site.documents||[])if(d.visible!==false){const li=add(dl,"li");const h=add(li,"div");add(h,"h3",d.title);const b=add(li,"div",null,"body");add(b,"p",d.description||"PDF document");link(b,"Open PDF",d.href,"more");}if(!dl.children.length)docs.remove();
 const contact=section(root,"contact","Contact");const contacts=add(contact,"ul",null,"contact-list");if(resume){const li=add(contacts,"li");add(li,"span","Resume");link(li,site.resume.updated?"PDF · "+site.resume.updated:"View resume",resume);}
 for(const c of site.contacts||[]){const li=add(contacts,"li");add(li,"span",c.label);link(li,c.value||c.label,c.href);}
 root.insertBefore(work,ex);for(const k of ["work","experience","leadership","press","resources","documents"])if(!shown(k))root.querySelector("#"+k)?.remove();
 main.replaceChildren(...root.children);
 if(nav){const n=node("ul",null,"site-nav");for(const x of site.nav||[])if(safeHref(x.href)&&(x.href!=="models.html"||shown("models"))&&(!x.href.startsWith("#")||main.querySelector(x.href)))link(add(n,"li"),x.label,x.href);nav.replaceChildren(...n.children);}
 if(!preview){const brand=document.querySelector(".site-name");if(brand)brand.textContent=o.name;document.title=o.name+" | "+(o.headline||"Engineering portfolio");}
}
async function init(){try{const data=Object.fromEntries(await Promise.all(["site","projects","experience","press"].map(async k=>{const r=await fetch("assets/data/"+k+".json",{cache:"no-cache"});if(!r.ok)throw Error("Data unavailable");return [k,await r.json()];})));renderPortfolio(data,document.getElementById("main"),document.querySelector(".site-nav"));}catch(e){const s=document.getElementById("portfolio-load-status");if(s)s.textContent="Detailed portfolio temporarily unavailable. Resume and contact links remain available.";}}
if(typeof document!=="undefined"){window.PortfolioPreview={render:(data,mount)=>renderPortfolio(data,mount,null,{preview:true})};if(document.querySelector(".recruiter-intro"))init();}
})();
