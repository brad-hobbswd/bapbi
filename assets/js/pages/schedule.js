(function(){
 const host=document.getElementById('calendar-days');
 if(!host)return;
 const now=new Date();
 const year=now.getFullYear(), month=now.getMonth();
 const firstDay=new Date(year,month,1).getDay();
 const totalDays=new Date(year,month+1,0).getDate();
 const monthName=new Intl.DateTimeFormat(undefined,{month:'long',year:'numeric'}).format(now);
 document.getElementById('calendar-month-title').textContent=monthName+' at Bethesda';
 document.getElementById('calendar-month-badge').textContent=monthName;
 const specialEvents={
  '2026-12-20':[['','Church Christmas Dinner · Following Sunday morning worship','special']],
  '2026-12-24':[['','Christmas Eve','special']],
  '2026-12-25':[['','Christmas Day','special']],
  '2026-12-31':[['8:30 PM – 12:01 AM','New Year’s Eve · Watch Night Service','special']]
 };
 const weekly={
  0:[['10:00 AM','Recovery Ministry',''],['11:00 AM','Morning Worship',''],['12:00 PM','BethesdaKidz','']],
  1:[['7:30 AM','Morning Devotion',''],['7:00 PM','Woven Women Life Group','women']],
  2:[['7:30 AM','Morning Devotion',''],['7:00 PM','BAPBI','bapbi']],
  3:[['7:30 AM','Morning Devotion',''],['7:00 PM','Church Bible Study','']],
  4:[['7:30 AM','Morning Devotion',''],['7:00 PM','Rooted Men’s Life Group','women']],
  5:[['7:30 AM','Morning Devotion',''],['6:30 PM','Hour of Prayer · In person','prayer']],
  6:[['','On the Porch · Bro. Jeff Collins','porch']]
 };
 for(let i=0;i<firstDay;i++){const blank=document.createElement('div');blank.className='calendar-day empty';blank.setAttribute('aria-hidden','true');host.appendChild(blank);}
 for(let day=1;day<=totalDays;day++){
  const date=new Date(year,month,day), weekday=date.getDay();
  const cell=document.createElement('div');cell.className='calendar-day'+(day===now.getDate()?' today':'');
  const number=document.createElement('div');number.className='day-number';number.textContent=day;cell.appendChild(number);
  const dateKey=year+'-'+String(month+1).padStart(2,'0')+'-'+String(day).padStart(2,'0');
  const dayEvents=(weekly[weekday]||[]).map(item=>dateKey==='2026-12-31'&&item[1]==='Rooted Men’s Life Group'?[item[0],item[1]+' · May be cancelled for Watch Night',item[2]]:item);
  [...dayEvents,...(specialEvents[dateKey]||[])].forEach(item=>{
   const event=document.createElement('div');event.className='calendar-event '+item[2];
   const title=document.createElement('strong');title.textContent=item[1];event.appendChild(title);
   const time=document.createElement('small');time.textContent=item[0]||'Special guest';event.appendChild(time);
   cell.appendChild(event);
  });
  host.appendChild(cell);
 }
 const remainder=(firstDay+totalDays)%7;
 if(remainder){for(let i=remainder;i<7;i++){const blank=document.createElement('div');blank.className='calendar-day empty';blank.setAttribute('aria-hidden','true');host.appendChild(blank);}}
})();