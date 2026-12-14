import {readFileSync,existsSync,lstatSync,cpSync,mkdirSync,rmSync,writeFileSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {validateSchema,lintPortfolioPayload} from "../admin/admin.js";
const root=resolve(import.meta.dirname,"..");
export const releaseFiles=[
  "index.html","scholarship-profile.html","funding-resources.html","assets/css/scholarships.css","assets/js/funding-resources.js","lunar-rover-thermal.html","uav-research.html","draft.html","assets/css/draft-editor.css","assets/js/draft-editor.js","assets/css/styles.css","assets/js/portfolio-render.js","assets/js/inline-editor.js",
  "admin/index.html","admin/admin.js","admin/admin.css","assets/data/site.json","assets/data/projects.json",
  "assets/data/experience.json","assets/data/press.json","assets/resume/Adriel_Ventura_Resume.pdf",
  "models.html","assets/css/models.css","assets/js/models.js",
  "assets/vendor/three.module.min.js","assets/vendor/STLLoader.js","assets/vendor/GLTFLoader.js","assets/vendor/BufferGeometryUtils.js",
  "heat-sink.html","assets/js/main.js","assets/docs/heat-sink-thermal-design-report.pdf",
  "assets/projects/heat-sink-render-top.png",
  "assets/projects/heat-sink-matlab-resistance-mass.png",
  "assets/projects/heat-sink-convection-sensitivity.png",
  "assets/projects/heat-sink-fusion-15fin-result.png",
  "assets/projects/heat-sink-fusion-17fin-result.png",
  "assets/projects/heat-sink-drawing-15fin.png"
];
const errors=[];
let publicModels=[];
try {
  const source=JSON.parse(readFileSync(resolve(root,"assets/data/models.json"),"utf8"));
  publicModels=(source.models||[]).filter(m=>m.publicationApproved===true);
  for(const [i,m] of publicModels.entries()){
    if(/mona|itar|export.control|proprietary|stellant|co-op|employer/i.test([m.id,m.title,m.sourceNote].join(" "))) {errors.push("Model "+i+": restricted or employer-origin record cannot be released.");continue;}
    if(!/^assets\/models\/[a-z0-9][a-z0-9_-]*\.(stl|glb)$/i.test(m.file||"") || !["stl","glb"].includes(m.format) || !m.file.toLowerCase().endsWith("."+m.format)) {errors.push("Model "+i+": unsupported asset path or format.");continue;}
    if(!releaseFiles.includes(m.file))releaseFiles.push(m.file);
    const {caseStudyHref,...safe}=m;publicModels[i]=safe;
  }
  const schema=validateSchema("models",{models:publicModels}),lint=lintPortfolioPayload("models",{models:publicModels});
  for(const e of [...schema.errors,...lint.errors])errors.push("Public model: "+e.path+" did not pass validation.");
}catch {errors.push("Could not validate model publication list.");}
for(const path of releaseFiles)if(!existsSync(resolve(root,path))||!lstatSync(resolve(root,path)).isFile())errors.push("Required release file missing: "+path);
const data={};
for(const kind of ["site","projects","experience","press"]){
  try{
    data[kind]=JSON.parse(readFileSync(resolve(root,"assets/data/"+kind+".json"),"utf8"));
    const schema=validateSchema(kind,data[kind]),lint=lintPortfolioPayload(kind,data[kind]);
    for(const error of [...schema.errors,...lint.errors])errors.push(kind+": "+error.path+" did not pass validation.");
  }catch{errors.push(kind+": unreadable data file.");}
}
function link(value,label){
  if(value===undefined||value===null||value==="")return;
  if(typeof value!=="string"){errors.push(label+": invalid link.");return;}
  const raw=value.trim();
  if(/^https:\/\//i.test(raw)){
    try{const url=new URL(raw);if(url.username||url.password)throw Error();}catch{errors.push(label+": invalid external URL.");}
    return;
  }
  if(/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(raw))return;
  const [path,hash]=raw.replace(/^\.\//,"").split("#");
  if(!path){if(!["experience","work","leadership","press","contact","main","documents","resources"].includes(hash))errors.push(label+": unknown section.");return;}
  if(!releaseFiles.includes(path))errors.push(label+": file is not approved for this release manifest.");
  if(hash&&path!=="index.html"&&path!=="heat-sink.html")errors.push(label+": unexpected local fragment.");
}
if(data.site){for(const [i,d] of (data.site.documents||[]).entries())link(d.href,"Document "+i);link(data.site.resume?.pdf,"Resume");for(const [i,n] of (data.site.nav||[]).entries())link(n.href,"Navigation "+i);for(const [i,c] of (data.site.contacts||[]).entries())link(c.href,"Contact "+i);}
if(data.projects){link(data.projects.featured?.href,"Featured project");link(data.projects.featured?.image,"Featured image");for(const [i,p] of (data.projects.projects||[]).entries()){link(p.href,"Project "+i);link(p.image,"Project image "+i);}}
if(data.press)for(const [i,p] of (data.press.items||[]).entries())link(p.href,"Press "+i);
for(const page of ["index.html","models.html","heat-sink.html","lunar-rover-thermal.html","uav-research.html","draft.html","scholarship-profile.html","funding-resources.html"]){
  try{
    const html=readFileSync(resolve(root,page),"utf8");
    for(const m of html.matchAll(/(?:src|href)="(assets\/[^"]+|(?:models|heat-sink|index|scholarship-profile|funding-resources|lunar-rover-thermal|uav-research|draft)\.html(?:#[^"]*)?)"/g)){
      const path=m[1].split(/[?#]/)[0];
      if(!releaseFiles.includes(path)&&path!=="assets/data/models.json")errors.push(page+": unstaged local dependency "+path);
    }
  }catch{errors.push(page+": unreadable page.");}
}
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}
else{
  console.log("Release validation passed: "+releaseFiles.length+" explicitly listed files, 4 public datasets, "+publicModels.length+" selected models and local links.");
  if(process.argv.includes("--stage")){
    const out=resolve(root,"_site");
    rmSync(out,{recursive:true,force:true});
    mkdirSync(out,{recursive:true});
    for(const path of releaseFiles){const target=resolve(out,path);mkdirSync(dirname(target),{recursive:true});cpSync(resolve(root,path),target);}
    writeFileSync(resolve(out,"assets/data/models.json"),JSON.stringify({models:publicModels},null,2)+"\n");
    console.log("Staged reviewed files and "+publicModels.length+" individually selected models; full admin model data is not included.");
  }
}
