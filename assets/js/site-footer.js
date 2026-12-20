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
  ["contact.html","Contact & Connect"],
  ["news.html","News"]
 ];
 const addFavicon=()=>{
  const iconPath="assets/images/72AF1824-7EE2-475B-BFF0-A511C5779FD7.png";
  [["icon","image/png"],["apple-touch-icon","image/png"]].forEach(([rel,type])=>{
   let link=document.querySelector('link[rel="'+rel+'"]');
   if(!link){link=document.createElement("link");link.rel=rel;document.head.append(link);}
   link.type=type;
   link.href=iconPath;
  });
 };
 const addStyles=()=>{
  let link=[...document.querySelectorAll('link[rel="stylesheet"]')].find(item=>item.href.includes("assets/css/navigation.css"));
  if(!link){link=document.createElement("link");link.rel="stylesheet";document.head.append(link);}
  link.href="assets/css/navigation.css?v=20261220-footer-grid-credit-6";
 };
 const renderSharedChrome=()=>{
  addFavicon();
  addStyles();
  if(!document.querySelector('script[data-bapbi-search]')){const s=document.createElement("script");s.src="assets/js/search.js";s.defer=true;s.dataset.bapbiSearch="true";document.body.append(s);}
  // Make the BAPBI top banner a clean home link on every page.
  document.querySelectorAll(".masthead .banner-inner, header .banner-inner").forEach(container=>{
   const bannerImage=container.querySelector("img");
   if(!bannerImage) return;
   if(bannerImage.closest("a")) return;
   const homeLink=document.createElement("a");
   homeLink.href="index.html";
   homeLink.className="bapbi-home-banner-link";
   homeLink.setAttribute("aria-label","Bethesda Apostolic Pentecostal Bible Institute home");
   container.insertBefore(homeLink,bannerImage);
   homeLink.append(bannerImage);
  });
  const current=(location.pathname.split("/").pop()||"index.html").toLowerCase();
  document.querySelectorAll("header nav, .site-header nav, body > nav, .masthead + nav").forEach(nav=>{
   if(nav.closest("footer")) return;
   nav.classList.add("bapbi-main-nav");
   nav.setAttribute("aria-label","Main navigation");
   nav.innerHTML="";
   const inner=document.createElement("div");
   inner.className="bapbi-nav-inner";
   const menu=document.createElement("button");
   menu.type="button";menu.className="bapbi-menu-toggle";
   menu.setAttribute("aria-label","Open navigation menu");menu.setAttribute("aria-expanded","false");
   menu.innerHTML='<span></span><span></span><span></span>';
   menu.addEventListener("click",()=>{
    const open=inner.classList.toggle("menu-open");
    menu.setAttribute("aria-expanded",String(open));
    menu.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");
   });
   inner.append(menu);
   const linkList=document.createElement("div");
   linkList.className="bapbi-nav-links";
   links.forEach(([href,label])=>{
    const a=document.createElement("a");
    a.href=href;
    a.textContent=label;
    const selected=current===href || (current==="beliefs.html" && href==="about.html");
    if(selected){a.classList.add("active");a.setAttribute("aria-current","page");}
    linkList.append(a);
   });
   inner.append(linkList);
   const search=document.createElement("button");
   search.type="button";search.className="bapbi-search-trigger";search.setAttribute("aria-label","Search the BAPBI website");
   search.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7"></circle><path d="m16 16 5 5"></path></svg>';
   search.addEventListener("click",()=>window.dispatchEvent(new Event("bapbi:open-search")));
   inner.append(search);
   nav.append(inner);
  });
  let footer=document.querySelector("footer");
  if(!footer){footer=document.createElement("footer");document.body.append(footer);}
  footer.className="bapbi-footer";
  footer.innerHTML=`
   <div class="bapbi-footer-inner">
    <section class="bapbi-footer-brand" aria-label="Bethesda Bible Institute">
     <img class="bapbi-footer-logo" src="assets/images/72AF1824-7EE2-475B-BFF0-A511C5779FD7.png" alt="Bethesda Apostolic Pentecostal Bible Institute logo">
     <div class="bapbi-footer-brand-copy">
      <div class="bapbi-footer-name">Bethesda Apostolic Pentecostal Bible Institute</div>
      <span class="bapbi-footer-tagline">Equipping Believers<br>Building Leaders<br>Advancing the Kingdom</span>
     </div>
    </section>
    <nav class="bapbi-footer-explore" aria-label="Explore BAPBI">
     <h2 class="bapbi-footer-heading">Explore BAPBI</h2>
     <div class="bapbi-footer-links">
      <a href="about.html">About BAPBI</a><a href="beliefs.html">Our Beliefs</a>
      <a href="curriculum.html">Academics</a><a href="courses.html">Courses</a>
      <a href="leadership.html">Faculty</a><a href="enrollment.html">Admissions</a>
      <a href="student-portal.html">Student Portal</a><a href="schedule.html">Calendar</a>
      <a href="news.html">News &amp; Updates</a><a href="resources.html">Resources</a>
      <a href="contact.html">Contact &amp; Connect</a>
     </div>
    </nav>
    <section class="bapbi-footer-connect" aria-label="Connect and information">
     <h2 class="bapbi-footer-heading">Connect &amp; Information</h2>
     <ul class="bapbi-footer-contact-links">
      <li><a href="https://mercyforyou.org/" target="_blank" rel="noopener noreferrer">Bethesda Tabernacle</a></li>
      <li><a href="https://www.facebook.com/profile.php?id=61586495520132" target="_blank" rel="noopener noreferrer">BAPBI on Facebook</a></li>
     </ul>
    </section>
    <div class="bapbi-footer-bottom">
     <div class="bapbi-footer-legal"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="copyright.html">Copyright</a><a href="LICENSE">License</a></div>
     <span class="bapbi-footer-copyright">© 2026 Bethesda Apostolic Pentecostal Bible Institute. All rights reserved.</span>
     <span class="bapbi-footer-motto">For the Kingdom. For His Glory.</span>
    </div>
    <div class="bapbi-design-credit">Website designed and developed by <a href="https://brad-hobbswd.github.io/brad-hobbswd/" aria-label="Visit Brad Hobbs Web Design homepage">Brad Hobbs Web Design</a></div>
   </div>`;

  // Page-specific support and feedback link, available throughout the site.
  const support=document.createElement("a");
  support.className="bapbi-page-support";
  support.href="mailto:bapbiweb@icloud.com";
  support.setAttribute("aria-label","Send feedback or request support about this page by email");
  support.innerHTML='<span class="bapbi-support-icon" aria-hidden="true">?</span><span class="bapbi-support-copy"><strong>Support</strong><small>Feedback on this page</small></span>';
  const pageTitle=document.title || current;
  const pageUrl=location.href;
  const feedbackSubject="BAPBI Website Feedback: "+pageTitle;
  const feedbackBody=[
   "Hello BAPBI Support,",
   "",
   "I am contacting you about the following page:",
   "Page title: "+pageTitle,
   "Page URL: "+pageUrl,
   "Date reported: "+new Date().toLocaleString(),
   "",
   "FEEDBACK DETAILS",
   "Type of feedback (choose one):",
   "[ ] Website problem or error",
   "[ ] Page content correction or update",
   "[ ] Suggestion for improvement",
   "[ ] Question about this page",
   "[ ] Accessibility or mobile display issue",
   "[ ] Other",
   "",
   "What were you trying to do?",
   "",
   "What happened, or what would you like to share?",
   "",
   "What did you expect to happen?",
   "",
   "Steps to reproduce the problem (if applicable):",
   "1.",
   "2.",
   "3.",
   "",
   "Device and browser (for technical issues):",
   "",
   "How urgent is this? (Low / Normal / Time-sensitive):",
   "",
   "Your name (optional):",
   "Your preferred reply email (optional):",
   "",
   "Additional details:",
   "",
   "You may attach a screenshot to this email if it helps explain the issue.",
   "",
   "Thank you."
  ].join(String.fromCharCode(13,10));
  support.addEventListener("click",event=>{
   event.preventDefault();
   const mailto="mailto:bapbiweb@icloud.com?subject="+encodeURIComponent(feedbackSubject)+"&body="+encodeURIComponent(feedbackBody);
   window.location.href=mailto;
  });
  document.body.append(support);
 };
 if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",renderSharedChrome,{once:true});
 else renderSharedChrome();
})();