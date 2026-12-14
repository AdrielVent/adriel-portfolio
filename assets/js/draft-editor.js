/* Local public-content editor. No GitHub writes, auth tokens or private source reads. */
(()=>{"use strict";
const kinds=["site","projects","experience","press"], key="portfolio-public-draft-v1";
const $=id=>document.getElementById(id);let original,draft;
function el(tag,text){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;}
const clone=x=>JSON.parse(JSON.stringify(x));
const labelFor=k=>k.replace(/([A-Z])/g," $1").replace(/^./,v=>v.toUpperCase());
const say=t=>{$("draft-status").textContent=t;};
const hide=new Set(["id","order","oauth","citizenship","modelId"]);
const makeId=()=> "draft-"+crypto.randomUUID();
function blank(v){
 if(typeof v==="string")return "";
 if(typeof v==="number")return 0;
 if(Array.isArray(v))return [];
 if(v&&typeof v==="object"){const o=Object.fromEntries(Object.entries(v).map(([k,x])=>[k,blank(x)]));if("id"in o)o.id=makeId();if("group"in o)o.group="mechanical";return o;}
 return "";
}
function button(label,action){const b=el("button",label);b.type="button";b.addEventListener("click",action);return b;}
function field(parent,obj,k){
 const v=obj[k];if(hide.has(k))return;
 if(Array.isArray(v)){const block=el("fieldset");block.className="draft-array";block.append(el("legend",labelFor(k)));v.forEach((x,i)=>{const item=el("div");item.className="draft-record";if(x&&typeof x==="object")for(const a of Object.keys(x))field(item,x,a);else field(item,v,i);
 const actions=el("div");actions.className="draft-array-actions";
 if(i>0)actions.append(button("Move up",()=>{[v[i-1],v[i]]=[v[i],v[i-1]];renderFields();say("Unsaved local edits.");}));
 if(i<v.length-1)actions.append(button("Move down",()=>{[v[i+1],v[i]]=[v[i],v[i+1]];renderFields();say("Unsaved local edits.");}));
 actions.append(button("Remove",()=>{v.splice(i,1);renderFields();say("Unsaved local edits.");}));item.append(actions);block.append(item);});
 const template=v[0]??(k==="projects"?{id:"",order:1,group:"mechanical",title:"",dates:"",context:"",summary:"",image:"",imageAlt:"",href:"",tags:[]}:k==="leadership"?{id:"",order:1,org:"",role:"",dates:"",bullets:[]}:k==="items"?{id:"",order:1,date:"",title:"",org:"",summary:"",href:""}:k==="contacts"?{label:"",value:"",href:""}:k==="nav"?{label:"",href:""}:k==="experience"?{id:"",order:1,org:"",role:"",location:"",dates:"",bullets:[]}:k==="metrics"?{label:"",value:""}:"");
 block.append(button("Add "+labelFor(k).toLowerCase()+" entry",()=>{v.push(blank(template));renderFields();say("Unsaved local edits.");}));parent.append(block);return;}
 if(v&&typeof v==="object"){const block=el("fieldset");block.className="draft-record";block.append(el("legend",labelFor(k)));for(const a of Object.keys(v))field(block,v,a);parent.append(block);return;}
 if(typeof v==="boolean"){const lab=el("label");lab.className="draft-field";const input=el("input");input.type="checkbox";input.checked=v;input.addEventListener("change",()=>{obj[k]=input.checked;say("Unsaved local edits.");});lab.append(input,el("span",labelFor(k)));parent.append(lab);return;}
 if(typeof v!=="string"&&typeof v!=="number")return;
 const lab=el("label");lab.className="draft-field";lab.append(el("span",typeof k==="number"?"Entry "+(k+1):labelFor(k)));
 let input;if(k==="group"){input=el("select");for(const g of ["thermal","mechanical","software"]){const o=el("option",g);o.value=g;input.append(o);}}else input=el(typeof v==="string"&&(/summary|bio|tagline/i.test(String(k))||v.length>80)?"textarea":"input");
 if(typeof v==="number")input.type="number";input.value=v;input.addEventListener("input",()=>{obj[k]=typeof v==="number"?Number(input.value):input.value;say("Unsaved local edits.");});lab.append(input);parent.append(lab);
}
function normalize(x){if(Array.isArray(x)){if(x.every(v=>v&&typeof v==="object"&&"order"in v))x.forEach((v,i)=>v.order=i+1);x.forEach(normalize);}else if(x&&typeof x==="object")Object.values(x).forEach(normalize);}
function renderFields(){normalize(draft);const mount=$("draft-fields");mount.replaceChildren();const item=draft[$("draft-kind").value];for(const k of Object.keys(item))field(mount,item,k);}
function preview(){normalize(draft);window.PortfolioPreview.render(draft,$("draft-preview-mount"));say("Preview refreshed. Nothing was published.");}
async function init(){try{
 original=Object.fromEntries(await Promise.all(kinds.map(async k=>{const r=await fetch("assets/data/"+k+".json",{cache:"no-store"});if(!r.ok)throw Error();return [k,await r.json()];})));
 draft=clone(original);
 try{const stored=JSON.parse(localStorage.getItem(key)||"null");if(stored&&kinds.every(k=>stored[k]&&typeof stored[k]==="object")){draft=stored;draft.site.oauth=clone(original.site.oauth);}}catch{}
 $("draft-kind").addEventListener("change",renderFields);$("draft-preview").addEventListener("click",()=>{preview();if(innerWidth<1100)$("draft-preview-mount").scrollIntoView({block:"start"});});
 $("draft-save").addEventListener("click",()=>{try{normalize(draft);const safe=clone(draft);delete safe.site.oauth;localStorage.setItem(key,JSON.stringify(safe));say("Saved on this device only.");}catch{say("Local storage unavailable. Download the section instead.");}});
 $("draft-reset").addEventListener("click",()=>{if(!confirm("Discard local edits?"))return;try{localStorage.removeItem(key);}catch{}draft=clone(original);renderFields();preview();});
 $("draft-export").addEventListener("click",()=>{normalize(draft);const k=$("draft-kind").value;const out=clone(draft[k]);if(k==="site")out.oauth=clone(original.site.oauth);const url=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)+"\n"],{type:"application/json"}));const a=el("a");a.href=url;a.download=k+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);say("Downloaded "+k+".json; no remote change.");});
 renderFields();preview();say("Local draft ready. Nothing was published.");
 }catch{say("Public content could not be loaded. No changes were made.");for(const id of ["draft-save","draft-preview","draft-export","draft-reset","draft-kind"])$(id).disabled=true;}}
 init();
})();
