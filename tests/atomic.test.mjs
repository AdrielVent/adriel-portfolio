import assert from "node:assert/strict";
import {test} from "node:test";
import {commitAtomically,buildCommitOperations,validateSchema,isSafeUrl} from "../admin/admin.js";
const edit={action:"upsert",path:"assets/data/site.json",contentBase64:"e30="};
function mock({stale=false,fail="",existingModel=false}={}){
 const calls=[];
 const api=async(method,path,body)=>{
   calls.push({method,path,body});
   if(path===fail)throw Error("simulated failure");
   if(method==="GET"&&path==="/git/ref/heads/main")return {object:{sha:stale?"other":"old"}};
   if(method==="PATCH"&&path==="/git/refs/heads/main")return {object:{sha:"new"}};
   if(path==="/git/commits/old")return {tree:{sha:"old-tree"}};
   if(path==="/git/trees/old-tree?recursive=1")return {tree:[{path:edit.path,type:"blob",mode:"100644"},...(existingModel?[{path:"assets/models/example.stl",type:"blob",mode:"100644"}]:[])]};
   if(path==="/git/blobs")return {sha:"new-blob"};
   if(path==="/git/trees")return {sha:"new-tree"};
   if(path==="/git/commits")return {sha:"new"};
   throw Error("Unexpected call");
 };
 return {calls,api};
}
test("single atomic, non-force ref update",async()=>{const {calls,api}=mock({existingModel:true});const result=await commitAtomically([edit,{action:"delete",path:"assets/models/example.stl"}],api,"main","old","test");assert.equal(result.head,"new");assert.equal(calls.filter(c=>c.method==="PATCH").length,1);assert.equal(calls.at(-1).body.force,false);assert.equal(calls.find(c=>c.path==="/git/trees").body.tree[1].sha,null);});
test("stale head rejected before any mutation",async()=>{const {api,calls}=mock({stale:true});await assert.rejects(commitAtomically([edit],api,"main","old","test"),/changed externally/);assert.ok(calls.every(c=>c.method==="GET"));});
test("failed object creation never moves ref",async()=>{const {api,calls}=mock({fail:"/git/commits"});await assert.rejects(commitAtomically([edit],api,"main","old","test"));assert.ok(!calls.some(c=>c.method==="PATCH"));});
test("missing model asset rejected",async()=>{const {api,calls}=mock();await assert.rejects(commitAtomically([edit],api,"main","old","test",["assets/models/missing.stl"]),/missing or invalid/);assert.ok(calls.every(c=>c.method==="GET"));});
test("no accidental existing model replacement",async()=>{const {api,calls}=mock({existingModel:true});await assert.rejects(commitAtomically([{action:"upsert",path:"assets/models/example.stl",contentBase64:"AA=="}],api,"main","old","test"),/already has that name/);assert.ok(!calls.some(c=>c.method==="PATCH"));});
test("unauthorized path rejected",async()=>{const {api,calls}=mock();await assert.rejects(commitAtomically([{...edit,path:"index.html"}],api,"main","old","test"),/outside editable source/);assert.ok(!calls.some(c=>c.method==="PATCH"));});
test("empty save performs no API requests",async()=>{const {api,calls}=mock();assert.equal((await commitAtomically([],api,"main","old","test")).head,"old");assert.equal(calls.length,0);});
test("public unsafe URLs rejected",()=>{for(const url of ["javascript:alert(1)","data:text/html,a","//evil.test","../file"])assert.equal(isSafeUrl(url),false);});
test("no-op changes do not create operations",()=>assert.deepEqual(buildCommitOperations({original:{site:{x:1}},current:{site:{x:1}}}),[]));
