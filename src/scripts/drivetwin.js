const root = document.querySelector('.dt');
const one = s => root.querySelector(s);
const all = s => [...root.querySelectorAll(s)];
const menu=one('.dt-menu div'), links=all('.dt-menu div a');
const sections=links.map(a=>one(a.hash));
let current=-1;
function section(){
 let next=0;
 sections.forEach((item,i)=>{if(item.getBoundingClientRect().top<=118)next=i});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-8) next=sections.length-1;
 if(next===current)return;
 current=next;
 links.forEach((a,i)=>i===next?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 const link=links[next];
 if(link.offsetLeft<menu.scrollLeft||link.offsetLeft+link.offsetWidth>menu.scrollLeft+menu.clientWidth){
   menu.scrollTo({left:link.offsetLeft-menu.clientWidth/2+link.offsetWidth/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
}
addEventListener('scroll',section,{passive:true});
addEventListener('resize',section);
section();
function switcher(attr,change){
 const controls=all('['+attr+']');
 controls.forEach(btn=>btn.addEventListener('click',()=>{
  controls.forEach(other=>other.setAttribute('aria-pressed',String(other===btn)));
  change(btn.getAttribute(attr));
 }));
}
switcher('data-mode',mode=>one('.dt-map').dataset.focus=mode);
const slider=one('#dt-time');
const runs=JSON.parse(one('.dt-trip').dataset.readings);
function display(t){
 slider.value=String(t);
 const time=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
 const values=runs.map(a=>a[t-1]);
 const formatted=values.map(v=>v==null?'Arrived at 8:36':v.toFixed(3)+'%');
 one('#dt-clock').textContent=time;
 one('#dt-a').textContent=formatted[0];
 one('#dt-b').textContent=formatted[1];
 slider.setAttribute('aria-valuetext',time+', with a stop '+formatted[0]+', without a stop '+formatted[1]);
 for(const g of all('.tracker')){
    const [left,right,top,bottom]=g.dataset.bounds.split(',').map(Number);
    const x=left+t*(right-left)/696;
    const y=v=>top+(12.16-v)*(bottom-top)/2.81;
    g.replaceChildren();
    function draw(tag,attributes) {
      const shape=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [k,v] of Object.entries(attributes))shape.setAttribute(k,String(v));
      g.appendChild(shape);
    }
    draw('line',{x1:x,x2:x,y1:top,y2:bottom,stroke:'#fff','stroke-dasharray':'3 5'});
    values.forEach((v,i)=>{if(v!=null)draw('circle',{cx:x,cy:y(v),r:6,fill:i?'#ffcc84':'#86e2c9',stroke:'#202337','stroke-width':2})});
 }
}
slider.addEventListener('input',()=>display(Number(slider.value)));
for(const svg of all('.dt-trace svg')){
 const [left,right]=svg.querySelector('.tracker').dataset.bounds.split(',').map(Number);
 function selectTime(e){
   const r=svg.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width*svg.viewBox.baseVal.width;
   display(Math.max(1,Math.min(696,Math.round((x-left)*696/(right-left)))));
 }
 svg.addEventListener('click',selectTime);
 svg.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')selectTime(e)});
}
one('[data-second]').onclick=()=>display(374);
display(374);
const events=all('[data-at]'),reports=all('.dt-report > div');
let active=3;
function show(n){
 active=Math.min(Math.max(n,0),events.length-1);
 events.forEach((e,i)=>{e.setAttribute('aria-pressed',String(i===active));reports[i].hidden=i!==active});
 one('.dt-eventline i').style.left=100*Number(events[active].dataset.at)/696+'%';
 one('#dt-counter').textContent=(active+1)+' / '+events.length;
 one('#dt-prev').disabled=active===0;one('#dt-next').disabled=active===events.length-1;
}
events.forEach((e,i)=>e.onclick=()=>show(i));
one('#dt-prev').onclick=()=>show(active-1);
one('#dt-next').onclick=()=>show(active+1);
show(3);
