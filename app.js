const $=id=>document.getElementById(id);
const CLASSES=[
 {d:0,s:9,e:10.5,code:"IT211",name:"Human–Computer Interaction",room:"CL 2",c:0},
 {d:0,s:13,e:14.5,code:"PATH FIT 3",name:"Physical Activity Towards Health and Fitness 1",room:"CL 1",c:1},
 {d:1,s:8,e:9.5,code:"IT213",name:"Platform Technologies",room:"R 203",c:2},
 {d:1,s:10,e:11.5,code:"IT 214",name:"Object Oriented Programming",room:"CL 3",c:3},
 {d:2,s:9,e:10.5,code:"IT 212",name:"Fundamentals of Database Systems",room:"CL 2",c:0},
 {d:3,s:9,e:10.5,code:"IT 215",name:"Accounting Principles",room:"CL 1",c:1},
 {d:4,s:8,e:9,code:"EnviSci",name:"Environmental Science",room:"CL 3",c:4}];
const ROOMS=[
 {name:"Accounting Principles",room:"CL 1",loc:"IT Building · 1st floor",seats:40,type:"Computer lab",dir:"Enter the IT Building main door; CL 1 is the first room on your left."},
 {name:"Human–Computer Interaction",room:"CL 2",loc:"IT Building · 2nd floor",seats:40,type:"Computer lab",dir:"Take the stairs beside the lobby to the 2nd floor; CL 2 is at the end of the hall."},
 {name:"Object Oriented Programming",room:"CL 3",loc:"IT Building · 2nd floor",seats:35,type:"Computer lab",dir:"2nd floor, next to CL 2 on the right side of the hall."},
 {name:"Platform Technologies",room:"R 203",loc:"IT Building",seats:45,type:"AVR",dir:"2nd floor, third door from the stairs."}];
const DAYS=["Mon","Tue","Wed","Thu","Fri"],NUMS=[7,8,9,10,11],H0=7,H1=16,RH=93;
const hh=h=>String(h).padStart(2,"0")+":00";

function calendar(id,compact){
  let h='<div class="cal"><div></div>'+DAYS.map((d,i)=>`<div class="dh ${i==0?'today':''}">${d}<b>${NUMS[i]}</b></div>`).join('');
  h+='<div class="times">'+Array.from({length:H1-H0},(_,i)=>`<div>${hh(H0+i)}</div>`).join('')+'</div>';
  for(let d=0;d<5;d++){
    h+='<div class="col">'+Array.from({length:H1-H0},()=>'<div class="row"></div>').join('');
    CLASSES.filter(c=>c.d==d).forEach(c=>{
      const top=(c.s-H0)*RH+4,ht=(c.e-c.s)*RH-8;
      h+=`<div class="ev c${c.c}" style="top:${top}px;height:${ht}px"><b>${c.code}</b>${compact&&c.name.length>22?c.name.slice(0,22)+'…':c.name}<small>◎ ${c.room}</small></div>`;
    });
    h+='</div>';
  }
  $(id).innerHTML=h+'</div>';
}
if($('cal1'))calendar('cal1',true);
if($('cal2'))calendar('cal2',false);
const L=[["IT 211",0],["IT 215",1],["IT 213",2],["IT 214",3],["EnviSci",4]];
const cols=["#8a5fe0","#4a7be0","#e8993a","#3fa578","#d9698a"];
const lg=L.map(([n,c])=>`<span><i style="border-color:${cols[c]}"></i>${n}</span>`).join('');
['legend','legend2'].forEach(i=>{if($(i))$(i).innerHTML=lg});

function renderRooms(){
  if(!$('roomList'))return;
  const q=$('q'),roomList=$('roomList');
  const t=q.value.toLowerCase(),f=document.getElementById('f').value;
  roomList.innerHTML=ROOMS.filter(r=>(!f||r.type==f)&&(r.name+r.room+r.loc).toLowerCase().includes(t)).map((r,i)=>`
   <div class="card room"><div class="ico" style="margin:0">◎</div><div class="r" style="margin-top:-52px;justify-content:flex-end">${r.type}</div>
   <h3>${r.name}</h3><p>${r.room} · ${r.loc}</p><p>${r.seats} seats</p>
   <button class="btn" onclick="this.nextElementSibling.hidden=!this.nextElementSibling.hidden">View directions →</button>
   <div class="dir" hidden>${r.dir}</div></div>`).join('')||'<p class="sub">No rooms match. Try a room number like “CL 2”.</p>';
}
if($('q')){$('q').oninput=renderRooms;$('f').onchange=renderRooms;renderRooms();}

if($('add'))$('add').onclick=()=>alert('Add class: connect this button to your own form or backend.');

if($('svg')){
let z=1;const svg=$('svg'),zv=$('zv');const setZ=v=>{z=Math.min(2,Math.max(.5,v));svg.style.transform=`scale(${z})`;zv.textContent=Math.round(z*100)+'%'};
$('zi').onclick=()=>setZ(z+.25);$('zo').onclick=()=>setZ(z-.25);$('zr').onclick=e=>{e.preventDefault();setZ(1)};
}