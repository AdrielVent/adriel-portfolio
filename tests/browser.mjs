import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {chromium,webkit} from "playwright";
const root=resolve(import.meta.dirname,"..");
const fixture={
site:{owner:{name:"Example Student",location:"Example City",citizenship:"Not listed",availability:"Seeking internships",headline:"Mechanical engineering",tagline:"Design. Analyze. Build.",bio:"Example bio.",skills:["CAD"]},nav:[{label:"Projects",href:"#work"}],resume:{pdf:"assets/resume/example.pdf",updated:"Today"},contacts:[{label:"Email",value:"Contact",href:"mailto:example@example.com"}],oauth:{githubOwner:"example",githubRepo:"example",branch:"main",allowedLogin:"example",clientId:"",proxyUrl:""}},
projects:{featured:{id:"feature",title:"Featured design",eyebrow:"Coursework",summary:"Engineering study.",metrics:[],href:"#work",modelId:""},projects:[{id:"project-a",order:1,group:"mechanical",title:"Example project",dates:"2026",context:"Coursework",summary:"Engineering study.",image:"",imageAlt:"",href:"",tags:[]}]},
models:{models:["alpha","beta"].map((id,i)=>({id,order:i+1,title:"Example "+id,category:"Design",file:"assets/models/"+id+".stl",format:"stl",date:"2026",summary:"Engineering model.",specs:[{label:"Format",value:"STL"}],caseStudyHref:null,sourceNote:""}))},
experience:{experience:[{id:"exp",order:1,org:"Example company",role:"Student",location:"Example City",dates:"2026",bullets:["Engineering work."]}],leadership:[{id:"lead",order:1,org:"Example club",role:"Member",dates:"2026",bullets:[]}],education:{school:"Example University",degree:"Engineering",expected:"2027",honors:["Example honor"]}},
press:{items:[{id:"article",order:1,date:"2026",title:"Example article",org:"Example news",summary:"Student story.",href:""}]}
};
const allowed=new Set(["scholarship-profile.html","funding-resources.html","assets/css/scholarships.css","assets/js/funding-resources.js","draft.html","assets/css/draft-editor.css","assets/js/draft-editor.js","index.html","models.html","heat-sink.html","assets/js/main.js","admin/index.html","admin/admin.js","admin/admin.css","assets/css/styles.css","assets/css/models.css","assets/js/portfolio-render.js","assets/js/inline-editor.js","assets/js/models.js","assets/vendor/three.module.min.js","assets/vendor/STLLoader.js","assets/vendor/GLTFLoader.js","assets/vendor/BufferGeometryUtils.js"]);
Object.assign(fixture.projects.featured,{href:"heat-sink.html",image:"assets/projects/heat-sink-render-top.png",imageAlt:"Example heat sink",imageCaption:"Academic CAD example"});
fixture.models.models[0].publicationApproved=true;
fixture.site.documents=[{id:"heat-sink-report",title:"Heat sink report",description:"Example PDF",href:"assets/docs/heat-sink-thermal-design-report.pdf",visible:true}];
const syntheticStl="solid example\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 1 0 0\nvertex 0 1 0\nendloop\nendfacet\nendsolid example\n";
for(const figure of ["assets/projects/heat-sink-render-top.png","assets/projects/heat-sink-matlab-resistance-mass.png","assets/projects/heat-sink-convection-sensitivity.png","assets/projects/heat-sink-fusion-15fin-result.png","assets/projects/heat-sink-fusion-17fin-result.png","assets/projects/heat-sink-drawing-15fin.png"])allowed.add(figure);
const server=createServer((req,res)=>{
 const pathname=new URL(req.url,"http://localhost").pathname;
 const match=pathname.match(/^\/assets\/data\/(\w+)\.json$/);
 if(match&&fixture[match[1]]){res.writeHead(200,{"Content-Type":"application/json"});return res.end(JSON.stringify(fixture[match[1]]));}
 if(pathname==="/assets/models/alpha.stl"){res.writeHead(200,{"Content-Type":"model/stl"});return res.end(syntheticStl);}
 const path=pathname==="/"?"index.html":pathname==="/admin/"?"admin/index.html":pathname.slice(1);
 if(!allowed.has(path)){res.writeHead(404);return res.end("Not found");}
 const type=path.endsWith(".js")?"text/javascript":path.endsWith(".css")?"text/css":path.endsWith(".png")?"image/png":"text/html";
 res.writeHead(200,{"Content-Type":type});res.end(readFileSync(resolve(root,path)));
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port;
try{
 for(const [name,engine,viewport] of [["Chromium",chromium,{width:1280,height:800}],["WebKit mobile",webkit,{width:390,height:844}]]){
   const browser=await engine.launch({headless:true});
   try{
     const context=await browser.newContext({viewport});
     await context.route("**/*",route=>route.request().url().startsWith(url)?route.continue():route.abort());
     const page=await context.newPage();const errors=[];page.on("pageerror",error=>errors.push(error.message));
     page.on("dialog",d=>d.accept());
     await page.goto(url+"/");
     await page.getByRole("heading",{name:"Example Student",exact:true}).waitFor();
     for(const id of ["experience","work","leadership","press","contact"])assert.equal(await page.locator("#"+id).count(),1);
     assert.ok(await page.getByRole("link",{name:"View resume (PDF)"}).isVisible());
     assert.equal(await page.getByRole("link",{name:"Open full heat sink report (PDF)"}).getAttribute("href"),"assets/docs/heat-sink-thermal-design-report.pdf");
     assert.equal(await page.locator("#documents").getByRole("link",{name:"Open PDF"}).count(),1);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     await page.getByRole("link",{name:"Browse interactive CAD models"}).click();
     await page.getByRole("heading",{name:"Example alpha",exact:true}).waitFor();
     assert.equal(await page.locator("#models-dial button").count(),1);
     assert.ok(await page.locator("#btn-next").isDisabled());
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     assert.equal(await page.getByRole("button",{name:/Model 2:/}).count(),0);
     await page.goto(url+"/");
     await page.getByRole("link",{name:"Read the engineering case study"}).waitFor();
     await page.getByAltText("Example heat sink").scrollIntoViewIfNeeded();
     await page.waitForFunction(()=>{const i=document.querySelector(".engineering-feature img");return i?.complete&&i.naturalWidth>0});
     await page.getByRole("link",{name:"Read the engineering case study"}).click();
     await page.getByRole("heading",{name:/Heat sink for a 100/}).waitFor();
     assert.ok(await page.getByRole("heading",{name:"Results and limitations",exact:true}).isVisible());
     assert.ok(await page.getByRole("link",{name:"Inspect the CAD model in 3D"}).isVisible());
     const figure=page.locator(".case-render img");await figure.scrollIntoViewIfNeeded();
     await page.waitForFunction(()=>{const i=document.querySelector(".case-render img");return i?.complete&&i.naturalWidth>0});
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     await page.goto(url+"/draft.html");
     await page.getByText("Local draft ready. Nothing was published.").waitFor();
     await page.getByLabel("Name",{exact:true}).fill("Example edited student");
     await page.getByRole("button",{name:"Preview",exact:true}).click();
     assert.equal(await page.locator("#draft-preview-mount h1").textContent(),"Example edited student");
     await page.getByRole("button",{name:"Save on this device"}).click();
     await page.reload();
     await page.getByText("Local draft ready. Nothing was published.").waitFor();
     assert.equal(await page.getByLabel("Name",{exact:true}).inputValue(),"Example edited student");
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     await page.getByRole("button",{name:"Discard draft"}).click();
     assert.equal(await page.getByLabel("Name",{exact:true}).inputValue(),"Example Student");
     await page.goto(url+"/");
     await page.getByRole("link",{name:"Education, leadership and service",exact:true}).waitFor();
     await page.getByRole("link",{name:"Official funding resources for students",exact:true}).click();
     await page.getByRole("heading",{name:"Engineering student funding resources",exact:true}).waitFor();
     await page.getByText("10 of 10 resources",{exact:true}).waitFor();
     await page.getByLabel("Filter by type").selectOption("Scholarship");
     await page.getByText("5 of 10 resources",{exact:true}).waitFor();
     await page.locator('[data-save="eaa"]').check();
     await page.getByLabel("Filter by type").selectOption("saved");
     await page.getByText("1 of 10 resources",{exact:true}).waitFor();
     await page.reload();
     await page.getByText("10 of 10 resources",{exact:true}).waitFor();
     assert.ok(await page.locator('[data-save="eaa"]').isChecked());
     await page.getByRole("button",{name:"Clear saved list"}).click();
     assert.ok(!(await page.locator('[data-save="eaa"]').isChecked()));
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     await page.goto(url+"/scholarship-profile.html");
     await page.getByRole("heading",{name:"Education, leadership and service",exact:true}).waitFor();
     assert.ok(await page.getByRole("link",{name:"University announcement"}).isVisible());
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     await page.goto(url+"/admin/?mock=1");
     await page.getByText("Mock Local Session: example").waitFor();
     assert.ok(await page.locator("#btn-quick-commit").isDisabled());
     await page.getByRole("tab",{name:"Content table"}).click();
     await page.getByLabel("Filter content type").selectOption("Project");
     const visibility=page.getByRole("checkbox",{name:"Show Example project"});
     assert.ok(await visibility.isChecked());await visibility.uncheck();
     await page.getByRole("tab",{name:"Profile & Links"}).click();
     await page.getByLabel("Headline",{exact:true}).fill("Edited headline");
     await page.getByRole("tab",{name:"3D Models"}).click();
     const picker=page.getByRole("combobox",{name:"Select a 3D model",exact:true});
     await picker.selectOption("beta");
     assert.equal(await picker.inputValue(),"beta");
     const record=page.locator('[data-item-id="beta"]');
     assert.ok(await record.isVisible());
     assert.ok(await page.locator('[data-item-id="alpha"]').isHidden());
     await record.getByLabel("Title",{exact:true}).fill("Edited model");
     await record.getByRole("button",{name:"Move up"}).click();
     await record.getByRole("button",{name:"Remove model entry"}).click();
     assert.equal(await page.locator('[data-item-id="beta"]').count(),0);
     await page.locator("#orphan-file-cleanup input").check();
     await page.getByRole("tab",{name:"Projects",exact:true}).click();
     await page.locator('[data-item-id="project-a"]').getByLabel("Title",{exact:true}).fill("Edited project");
     await page.getByRole("tab",{name:"Experience & Leadership"}).click();
     await page.locator('[data-item-id="exp"]').getByLabel("Role",{exact:true}).fill("Edited role");
     await page.getByRole("tab",{name:"Press & Articles"}).click();
     await page.locator('[data-item-id="article"]').getByLabel("Title",{exact:true}).fill("Edited article");
     await page.getByRole("tab",{name:/Review changes/}).click();
     const msg=page.getByLabel("Commit message");
     await msg.fill("");await msg.pressSequentially("Test draft save");
     assert.equal(await msg.inputValue(),"Test draft save");
     await page.locator("#btn-commit").click();
     await page.getByText(/Saved \d+ operation/).waitFor();
     assert.ok(await page.locator("#btn-quick-commit").isDisabled());
     await page.getByRole("button",{name:"Publish website"}).click();
     await page.getByText("Mock release requested. Nothing was published.").waitFor();
     await page.reload();await page.getByText("Mock Local Session: example").waitFor();
     await page.getByRole("tab",{name:"Profile & Links"}).click();
     assert.equal(await page.getByLabel("Headline",{exact:true}).inputValue(),"Edited headline");
     await page.getByRole("tab",{name:"Content table"}).click();
     await page.getByLabel("Filter content type").selectOption("Project");
     assert.ok(!(await page.getByRole("checkbox",{name:"Show Edited project"}).isChecked()));
     await page.getByLabel("Filter content type").selectOption("Document");
     assert.equal(await page.locator(".content-grid").getByRole("link",{name:"Open"}).getAttribute("href"),"../assets/docs/heat-sink-thermal-design-report.pdf");
     const denied=await context.newPage();
     await denied.goto(url+"/admin/?mock=1&mockRole=nonowner");
     await denied.getByText("Access Denied (403)",{exact:true}).waitFor();
     assert.ok(await denied.getByLabel("Headline",{exact:true}).isDisabled());
     assert.ok(await denied.locator("#btn-quick-commit").isDisabled());
     assert.ok(await denied.locator("#btn-publish").isDisabled());
     assert.deepEqual(errors,[]);
     console.log(name+": homepage, responsive width, mock authentication, model selection/reorder/removal, draft editing, commit typing, persistence and owner gate passed.");
   }finally{await browser.close();}
 }
}finally{server.close();}
