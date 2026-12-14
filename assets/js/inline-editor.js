/* Unified admin entry point. The previous live-DOM serializer is intentionally disabled. */
(function(){
"use strict";
try{localStorage.removeItem("gh_pat_portfolio");}catch{}
const path=location.pathname;
const target=(path.endsWith("models.html")?"admin/?tab=models":"admin/?tab=grid");
function open(){location.assign(target);}
const old=document.getElementById("admin-login-btn");if(old)old.remove();
const footer=document.querySelector(".site-footer .wrap");if(footer){const p=document.createElement("p");const a=document.createElement("a");a.href=target;a.textContent=path.endsWith("models.html")?"Manage models":"Manage portfolio";p.append(a);footer.append(p);}
window.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==="e"){e.preventDefault();open();}});
})();
