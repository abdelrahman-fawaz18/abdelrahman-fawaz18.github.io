import { loads, series } from '../data/ev-uplink.json';

const panel = document.querySelector('#comparison');
const chart = panel.querySelector('#gain-chart');
const range = panel.querySelector('#dl-index');
const last = loads.length - 1;
const maxLoad = loads[last];
const order = ['DIAG', 'ALERT', 'FAULT'];
const colors = ['#9dc9f6', '#f5ca78', '#ff9881'];
const fmt = v => v === 100 ? '100%' : v.toFixed(2) + '%';
const signed = v => Math.abs(v) < .005 ? '0.00' : (v < 0 ? '−' : '+') + Math.abs(v).toFixed(2);
const left = 35, rightInset = 15;
let picked = last;

// The sweep samples congestion more densely around 28 Mbps. Space points by rate.
function draw(){
 const w=chart.clientWidth;
 if(!w)return;
 const h=w>640?298:262;
 const right=w-rightInset,top=17,bottom=h-33;
 const x=v=>left+(right-left)*v/maxLoad,y=v=>top+(40-v)*(bottom-top)/46;
 let items='';
 const stroke=(d,color,width=1,extra='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" ${extra}/>`;
 const text=(xx,yy,t,anchor='middle')=>`<text x="${xx}" y="${yy}" fill="#bebbb6" text-anchor="${anchor}" font-size="12">${t}</text>`;
 for (const v of [-5,0,10,20,30,40]){
    items+=stroke(`M${left} ${y(v)}H${right}`,v===0?'#efede396':'#ffffff1c')+text(left-8,y(v)+4,v>0?'+'+v:v,'end');
 }
 for(const l of w>440?[0,5,10,15,20,25,30,35,40]:[0,10,20,30,40])items+=text(x(l),h-7,l);
 const xx=x(loads[picked]);
 items+=stroke(`M${xx} ${top-5}V${bottom+2}`,'#eee7dcaa',1.2,'stroke-dasharray="3 4"');
 for(const [j,c] of order.entries()){
   const points=series[c].map((r,i)=>[x(loads[i]),y(r.gain[0])]);
   const d='M'+points.map(p=>p.join(' ')).join('L');
   items+=stroke(d,colors[j],2.4);
   for(const [i,[cx,cy]] of points.entries())items+=`<circle cx="${cx}" cy="${cy}" fill="${colors[j]}" r="${i===picked?5:w<500?1.6:2.45}" stroke="#17181a" stroke-width="${i===picked?2:.4}"/>`;
 }
 chart.setAttribute('viewBox',`0 0 ${w} ${h}`);
 chart.setAttribute('height',h);
 chart.innerHTML=items;
}
function showRate(idx) {
  picked = Math.max(0, Math.min(idx, last));
  const load = loads[picked] + ' Mbps';
  range.value = picked;
  range.setAttribute('aria-valuetext', load);
  panel.querySelector('output').textContent = load;
  panel.querySelector('[data-step="-1"]').disabled = picked === 0;
  panel.querySelector('[data-step="1"]').disabled = picked === last;
  panel.querySelectorAll('[data-series]').forEach(box => {
    const {base,qos,gain} = series[box.dataset.series][picked];
    box.querySelector('b').textContent = signed(gain[0]) + ' pp';
    box.querySelector(':scope > div > span').textContent = fmt(base[0]) + ' → ' + fmt(qos[0]);
    box.querySelector('small').textContent = '95% CI   ' + signed(gain[1]) + ' to ' + signed(gain[2]) + ' pp';
  });
  draw();
}

function selectPoint(event) {
  const rect = chart.getBoundingClientRect();
  const rate = (event.clientX - rect.left - left) * maxLoad / (rect.width - left - rightInset);
  const index = loads.reduce((best,n,i) => Math.abs(n-rate) < Math.abs(loads[best]-rate) ? i : best, 0);
  if (index !== picked) showRate(index);
}

chart.addEventListener('pointerdown', event => {
  chart.setPointerCapture(event.pointerId);
  selectPoint(event);
});
chart.addEventListener('pointermove', event => {
  if (chart.hasPointerCapture(event.pointerId)) selectPoint(event);
});
range.addEventListener('input', () => showRate(range.valueAsNumber));
panel.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => showRate(picked + Number(button.dataset.step)));
});
new ResizeObserver(draw).observe(chart);
showRate(last);
