import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root=process.cwd();
const skipDirs=new Set([".git",".github","node_modules","vendor"]);
const excludedFiles=new Set(["news.html"]);
const pages=[];
function walk(dir){
 for(const item of fs.readdirSync(dir,{withFileTypes:true})){
  if(item.name.startsWith(".") || skipDirs.has(item.name)) continue;
  const full=path.join(dir,item.name);
  if(item.isDirectory()){walk(full);continue;}
  if(!item.isFile() || !item.name.toLowerCase().endsWith(".html")) continue;
  const rel=path.relative(root,full).split(path.sep).join("/");
  if(excludedFiles.has(rel)) continue;
  const html=fs.readFileSync(full,"utf8");
  const title=(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||rel.replace(/\.html$/,"")).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
  const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||html;
  const text=main.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/\s+/g," ").trim();
  pages.push({title,url:rel,content:text.slice(0,12000)});
 }
}
walk(root);
pages.sort((a,b)=>a.title.localeCompare(b.title));
fs.mkdirSync(path.join(root,"assets/data"),{recursive:true});
fs.writeFileSync(path.join(root,"assets/data/search-index.json"),JSON.stringify({generatedAt:new Date().toISOString(),pages},null,2)+"\n");
const siteUrl="https://brad-hobbswd.github.io/bapbi/";
const sitemap=["<?xml version="1.0" encoding="UTF-8"?>","<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">",...pages.map(page=>"  <url><loc>"+siteUrl+page.url+"</loc></url>"),"</urlset>"].join("\n");
fs.writeFileSync(path.join(root,"sitemap.xml"),sitemap+"\n");
fs.writeFileSync(path.join(root,"robots.txt"),"User-agent: *\nAllow: /\nSitemap: "+siteUrl+"sitemap.xml\n");

let changed=[];
try{
 changed=execFileSync("git",["diff-tree","--no-commit-id","--name-only","-r","HEAD"],{encoding:"utf8"}).trim().split("\n").filter(Boolean);
}catch{}
changed=changed.filter(p=>!p.startsWith("assets/data/") && !p.startsWith(".github/") && p!=="news.html");
const relevant=changed.filter(p=>/\.html$/i.test(p)||/^assets\/(css|js)\//i.test(p));
const priorPath=path.join(root,"assets/data/news.json");
let prior=[];
if(fs.existsSync(priorPath)){try{prior=JSON.parse(fs.readFileSync(priorPath,"utf8")).items||[]}catch{}}
if(relevant.length){
 const subject=execFileSync("git",["log","-1","--pretty=%s"],{encoding:"utf8"}).trim()||"BAPBI website update";
 const date=execFileSync("git",["log","-1","--pretty=%cI"],{encoding:"utf8"}).trim()||new Date().toISOString();
 const pageChanges=relevant.filter(p=>p.endsWith(".html"));
 const linked=pageChanges.map(p=>({url:p,label:path.basename(p,".html").replace(/[-_]/g," ").replace(/\b\w/g,c=>c.toUpperCase())}));
 const nextReference=prior.reduce((max,item)=>Math.max(max,Number(item.referenceNumber)||0),0)+1;
 const entry={id:execFileSync("git",["rev-parse","--short","HEAD"],{encoding:"utf8"}).trim(),referenceNumber:nextReference,date,title:subject,summary:linked.length?("Published updates to "+linked.map(x=>x.label).join(", ")+"."):"A website design or functionality update was published.",links:linked.slice(0,8)};
 if(!prior.some(x=>x.id===entry.id)) prior.unshift(entry);
}
fs.writeFileSync(priorPath,JSON.stringify({updatedAt:new Date().toISOString(),items:prior.slice(0,60)},null,2)+"\n");
