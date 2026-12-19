/* Shared BAPBI navigation and footer across every page. */
(()=>{
 const links=[
  ["index.html","Home"],
  ["about.html","About BAPBI"],
  ["curriculum.html","Academics"],
  ["courses.html","Courses"],
  ["leadership.html","Faculty"],
  ["student-portal.html","Student Portal"],
  ["schedule.html","Calendar"],
  ["enrollment.html","Admissions"],
  ["resources.html","Resources"],
  ["contact.html","Contact & Connect"]
 ];
 const addStyles=()=>{
  if(document.getElementById("bapbi-shared-navigation-style")) return;
  const style=document.createElement("style");
  style.id="bapbi-shared-navigation-style";
  style.textContent=`
   .bapbi-main-nav{position:relative!important;z-index:100!important;width:100%;background:linear-gradient(180deg,#0a376d,#041e40)!important;box-shadow:0 5px 14px #061e3d35!important}
   .bapbi-main-nav .bapbi-nav-inner{width:min(1450px,100%);min-height:56px;margin:0 auto;display:flex;align-items:stretch;justify-content:center;gap:0}
   .bapbi-main-nav .bapbi-nav-inner>a{box-sizing:border-box;display:flex;flex:1 1 auto;align-items:center;justify-content:center;min-height:56px;padding:12px clamp(7px,1vw,15px);color:#fff!important;text-decoration:none!important;text-align:center;white-space:nowrap;font:800 clamp(.68rem,.82vw,.86rem)/1.2 Arial,Helvetica,sans-serif!important;text-transform:uppercase;transition:background-color .18s ease,color .18s ease}
   .bapbi-main-nav .bapbi-nav-inner>a:hover,.bapbi-main-nav .bapbi-nav-inner>a.active{background:#a8e500!important;color:#062b59!important}
   .bapbi-main-nav .bapbi-nav-inner>a:focus-visible{outline:3px solid #00a9dc;outline-offset:-3px}
   .bapbi-menu-toggle{display:none!important}
   @media(max-width:900px){.bapbi-main-nav .bapbi-nav-inner{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.bapbi-main-nav .bapbi-nav-inner>a{white-space:normal;min-height:48px;padding:10px 5px;font-size:.72rem!important}}
   @media(max-width:600px){.bapbi-main-nav .bapbi-nav-inner{grid-template-columns:repeat(2,minmax(0,1fr))}.bapbi-main-nav .bapbi-nav-inner>a{min-height:46px;font-size:.72rem!important}}
  `;
  document.head.append(style);
 };
 const renderSharedChrome=()=>{
  addStyles();
  const current=(location.pathname.split("/").pop()||"index.html").toLowerCase();
  document.querySelectorAll("header nav, .site-header nav, body > nav, .masthead + nav").forEach(nav=>{
   if(nav.closest("footer")) return;
   nav.classList.add("bapbi-main-nav");
   nav.setAttribute("aria-label","Main navigation");
   nav.innerHTML="";
   const inner=document.createElement("div");
   inner.className="bapbi-nav-inner";
   links.forEach(([href,label])=>{
    const a=document.createElement("a");
    a.href=href;
    a.textContent=label;
    const selected=current===href || (current==="beliefs.html" && href==="about.html");
    if(selected){a.classList.add("active");a.setAttribute("aria-current","page");}
    inner.append(a);
   });
   nav.append(inner);
  });
  let footer=document.querySelector("footer");
  if(!footer){footer=document.createElement("footer");document.body.append(footer);}
  footer.className="bapbi-footer";
  footer.innerHTML=`
   <div class="bapbi-footer-inner">
    <div class="bapbi-footer-brand">
     <img class="bapbi-footer-logo" src="assets/images/72AF1824-7EE2-475B-BFF0-A511C5779FD7.png" alt="BAPBI institute logo">
     <div><div class="bapbi-footer-name">Bethesda Apostolic Pentecostal Bible Institute</div><span class="bapbi-footer-tagline">Equipping Believers<br>Building Leaders<br>Advancing the Kingdom</span></div>
    </div>
    <div><strong class="bapbi-footer-heading">Explore BAPBI</strong><div class="bapbi-footer-links">
     <a href="about.html">About BAPBI</a><a href="beliefs.html">Our Beliefs</a>
     <a href="curriculum.html">Academics</a><a href="courses.html">Courses</a>
     <a href="leadership.html">Faculty</a><a href="enrollment.html">Admissions</a>
     <a href="student-portal.html">Student Portal</a><a href="schedule.html">Calendar</a>
     <a href="resources.html">Resources</a><a href="contact.html">Contact & Connect</a>
    </div></div>
    <div><strong class="bapbi-footer-heading">Connect & Information</strong>
     <p><a href="https://mercyforyou.org/" target="_blank" rel="noopener noreferrer">Bethesda Tabernacle</a></p>
     <p><a href="https://www.facebook.com/profile.php?id=61586495520132" target="_blank" rel="noopener noreferrer">BAPBI on Facebook</a></p>
     <p><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a></p>
     <p><a href="copyright.html">Copyright</a> · <a href="LICENSE">License</a></p>
    </div>
    <div class="bapbi-footer-bottom"><span>© 2026 Bethesda Apostolic Pentecostal Bible Institute. All rights reserved.</span><span>For the Kingdom. For His Glory.</span></div>
   </div>`;
 };
 if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",renderSharedChrome,{once:true});
 else renderSharedChrome();
})();