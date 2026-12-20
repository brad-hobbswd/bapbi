(()=>{if(document.getElementById("bapbi-search-panel"))return;
const style=document.createElement("style");style.textContent=`
#bapbi-search-panel{position:fixed;inset:0;z-index:9999;display:none;align-items:flex-start;justify-content:center;padding:10vh 18px 24px;background:#031a36b8;backdrop-filter:blur(5px)}
#bapbi-search-panel.open{display:flex}
#bapbi-search-panel .bapbi-search-dialog{width:min(720px,100%);max-height:80vh;overflow:auto;padding:clamp(20px,4vw,32px);border:1px solid #b9e9f7;border-radius:14px;background:#f8fcff;box-shadow:0 25px 80px #00152d55}
#bapbi-search-panel h2{margin:0 0 7px;color:#062b59;font:900 1.8rem Georgia,serif}
#bapbi-search-panel p{color:#58718a;line-height:1.55}
#bapbi-search-panel .bapbi-search-row{display:flex;gap:9px;margin:18px 0}
#bapbi-search-panel input{flex:1;min-width:0;padding:14px 15px;border:2px solid #a9dceb;border-radius:7px;background:white;color:#123;font:inherit}
#bapbi-search-panel button{padding:11px 15px;border:0;border-radius:7px;background:#062b59;color:white;font-weight:800;cursor:pointer}
#bapbi-search-panel .bapbi-search-close{float:right;background:#e5f4fa;color:#062b59}
#bapbi-search-results{display:grid;gap:10px}
#bapbi-search-results a{display:block;padding:14px;border:1px solid #d5e8f0;border-left:4px solid #00a9dc;border-radius:7px;background:#fff;color:#062b59;text-decoration:none}
#bapbi-search-results a:hover{border-left-color:#8fca00;background:#f5fbe9}
#bapbi-search-results strong{display:block;margin-bottom:4px}
#bapbi-search-results small{color:#526e85;line-height:1.5}
#bapbi-search-panel .bapbi-search-empty{padding:16px;border-radius:7px;background:#edf7fb;color:#38566d}
@media(max-width:520px){#bapbi-search-panel .bapbi-search-row{flex-direction:column}#bapbi-search-panel .bapbi-search-row button{min-height:44px}}
`;document.head.append(style);
const panel=document.createElement("section");panel.id="bapbi-search-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");panel.setAttribute("aria-labelledby","bapbi-search-title");
panel.innerHTML='<div class="bapbi-search-dialog"><button type="button" class="bapbi-search-close" aria-label="Close search">Close ✕</button><h2 id="bapbi-search-title">Search BAPBI</h2><p>Find Bible lessons, Apostolic doctrine, the oneness of God, Jesus name baptism, the Holy Ghost, courses, recordings, and student resources.</p><form class="bapbi-search-row"><input type="search" aria-label="Search the BAPBI website" placeholder="Try: oneness of God, Jesus name baptism, Holy Ghost…" autocomplete="off"><button type="submit">Search</button></form><div id="bapbi-search-results" aria-live="polite"><div class="bapbi-search-empty">Enter a word or phrase to search the website.</div></div></div>';
document.body.append(panel);
const input=panel.querySelector("input"),results=panel.querySelector("#bapbi-search-results");let pages=[];
fetch("assets/data/search-index.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("Search index is not available yet.");return r.json()}).then(data=>{pages=data.pages||[]}).catch(()=>{results.innerHTML='<div class="bapbi-search-empty">Search is preparing. Please try again shortly.</div>'});
function open(){panel.classList.add("open");input.focus()}
function close(){panel.classList.remove("open")}
window.addEventListener("bapbi:open-search",open);panel.querySelector(".bapbi-search-close").addEventListener("click",close);
panel.addEventListener("click",e=>{if(e.target===panel)close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();open()}});
function render(q){const terms=q.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!terms.length){results.innerHTML='<div class="bapbi-search-empty">Enter a word or phrase to search the website.</div>';return}
const found=pages.map(p=>{const title=(p.title||"").toLowerCase(),body=(p.content||"").toLowerCase(),url=(p.url||"").toLowerCase(),keywords=(p.keywords||[]).join(" ").toLowerCase();let score=0;for(const t of terms){if(title.includes(t))score+=7;if(url.includes(t))score+=2;if(keywords.includes(t))score+=5;if(body.includes(t))score+=1}return{p,score}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,25);
if(!found.length){results.innerHTML='<div class="bapbi-search-empty">No matching pages were found. Try another word or phrase.</div>';return}
results.innerHTML=found.map(({p})=>{const snippet=(p.content||"").slice(0,230);return '<a href="'+p.url.replace(/&/g,"&amp;").replace(/"/g,"&quot;")+'"><strong>'+esc(p.title)+'</strong><small>'+esc(snippet)+(p.content&&p.content.length>230?"…":"")+'</small></a>'}).join("")}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
panel.querySelector("form").addEventListener("submit",e=>{e.preventDefault();render(input.value)});
input.addEventListener("input",()=>render(input.value));
})();