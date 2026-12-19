/* Shared BAPBI footer: one source of truth for every page */
document.addEventListener("DOMContentLoaded",()=>{
 const old=document.querySelector("footer");
 if(!old)return;
 old.className="bapbi-footer";
 old.innerHTML=`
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
});