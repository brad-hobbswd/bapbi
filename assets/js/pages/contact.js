/* Contact page: recurring Sunday Facebook Live countdown.
   Service time is 11:00 AM America/New_York. */
(()=>{
 const zone="America/New_York";
 const partsAt=date=>{
  const p=new Intl.DateTimeFormat("en-US",{timeZone:zone,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}).formatToParts(date);
  return Object.fromEntries(p.filter(x=>x.type!=="literal").map(x=>[x.type,Number(x.value)]));
 };
 const zonedUtc=(y,m,d,h)=>{
  const desired=Date.UTC(y,m-1,d,h,0,0);
  let guess=desired;
  for(let i=0;i<3;i++){
   const p=partsAt(new Date(guess));
   const represented=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
   guess+=desired-represented;
  }
  return guess;
 };
 const el=id=>document.getElementById(id);
 const update=()=>{
  const now=new Date(), p=partsAt(now);
  const todayUtc=Date.UTC(p.year,p.month-1,p.day);
  const day=new Date(todayUtc).getUTCDay();
  let add=(7-day)%7;
  let targetDay=new Date(todayUtc+add*86400000);
  let target=zonedUtc(targetDay.getUTCFullYear(),targetDay.getUTCMonth()+1,targetDay.getUTCDate(),11);
  if(target<=now.getTime()){
   targetDay=new Date(todayUtc+(add+7)*86400000);
   target=zonedUtc(targetDay.getUTCFullYear(),targetDay.getUTCMonth()+1,targetDay.getUTCDate(),11);
  }
  const diff=Math.max(0,target-now.getTime());
  const total=Math.floor(diff/1000);
  const values={ "live-days":Math.floor(total/86400),"live-hours":Math.floor(total%86400/3600),"live-minutes":Math.floor(total%3600/60),"live-seconds":total%60 };
  Object.entries(values).forEach(([id,value])=>{const node=el(id);if(node)node.textContent=String(value).padStart(2,"0");});
  const status=el("live-status");
  if(status) status.textContent=diff<60000?"The countdown has reached service time. Join Bethesda Tabernacle on Facebook.":"Counting down to the next Sunday service.";
 };
 if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",()=>{update();setInterval(update,1000);},{once:true});
 else {update();setInterval(update,1000);}
})();