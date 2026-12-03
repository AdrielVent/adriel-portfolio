import {readFileSync,existsSync,lstatSync,cpSync,mkdirSync,rmSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {validateSchema,lintPortfolioPayload} from "../admin/admin.js";
const root=resolve(import.meta.dirname,"..");
export const releaseFiles=[
  "index.html","assets/css/styles.css","assets/js/portfolio-render.js","assets/js/inline-editor.js",
  "admin/index.html","admin/admin.js","admin/admin.css","assets/data/site.json","assets/data/projects.json",
  "assets/data/experience.json","assets/data/press.json","assets/resume/Adriel_Ventura_Resume.pdf"
];
const errors=[];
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
  if(!path){if(!["experience","work","press","contact","main"].includes(hash))errors.push(label+": unknown section.");return;}
  if(!releaseFiles.includes(path))errors.push(label+": file is not approved for this release manifest.");
  if(hash&&path!=="index.html")errors.push(label+": unexpected local fragment.");
}
if(data.site){link(data.site.resume?.pdf,"Resume");for(const [i,n] of (data.site.nav||[]).entries())link(n.href,"Navigation "+i);for(const [i,c] of (data.site.contacts||[]).entries())link(c.href,"Contact "+i);}
if(data.projects){link(data.projects.featured?.href,"Featured project");for(const [i,p] of (data.projects.projects||[]).entries()){link(p.href,"Project "+i);link(p.image,"Project image "+i);}}
if(data.press)for(const [i,p] of (data.press.items||[]).entries())link(p.href,"Press "+i);
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}
else{
  console.log("Release validation passed: "+releaseFiles.length+" explicitly listed files, 4 public datasets and local links.");
  if(process.argv.includes("--stage")){
    const out=resolve(root,"_site");
    rmSync(out,{recursive:true,force:true});
    mkdirSync(out,{recursive:true});
    for(const path of releaseFiles){const target=resolve(out,path);mkdirSync(dirname(target),{recursive:true});cpSync(resolve(root,path),target);}
    console.log("Staged reviewed file list; no model assets included.");
  }
}
