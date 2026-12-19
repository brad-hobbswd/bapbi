/* Shared BAPBI footer and navigation: applied consistently on every page. */
(()=>{
 const renderSharedChrome=()=>{
  document.querySelectorAll("nav").forEach(nav=>{
   const about=[...nav.querySelectorAll("a")].find(a=>a.getAttribute("href")==="about.html");
   if(!about || about.closest(".bapbi-about-menu")) return;
   const menu=document.createElement("div");
   menu.className="bapbi-about-menu";
   const sub=document.createElement("div");
   sub.className="bapbi-about-submenu";
   const beliefs=document.createElement("a");
   beliefs.href="beliefs.html";
   beliefs.textContent="Our Beliefs";
   sub.append(beliefs);
   about.parentNode.insertBefore(menu,about);
   menu.append(about,sub);
  });

  let footer=document.querySelector("footer");
  if(!footer){
   footer=document.createElement("footer");
   document.body.append(footer);
  }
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
     <a href="resources.html">Resources</a><a href="contact.html">Contact</a>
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