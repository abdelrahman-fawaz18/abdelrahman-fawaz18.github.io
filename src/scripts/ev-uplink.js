import './ev-overview.js';
import './ev-delivery.js';
import { loads, series } from '../data/ev-uplink.json';

const root = document.querySelector('.ev');
const $ = (selector) => root.querySelector(selector);
const all = (selector) => [...root.querySelectorAll(selector)];
const set = (selector, text) => { $(selector).textContent = text; };
const fmt = (v) => v.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2});
const pct = (v) => v === 100 ? '100%' : fmt(v) + '%';
const names = {DIAG:'Diagnostics', ALERT:'Alerts', FAULT:'Faults'};
const selected = (attr, value) => all('[data-' + attr + ']').forEach(b => b.setAttribute('aria-pressed', String(b.dataset[attr] === value)));

const explanations = {
  DIAG:'Diagnostics use UDP port 4000. In both configurations they share the default flow with the upload on port 5000. That leaves routine updates exposed to the upload backlog even when the urgent flows have separate buffers.',
  ALERT:'An alert goes to UDP port 4001. The dedicated rule moves its 350-byte messages out of the default buffer and onto QFI 3 with a low-latency 5QI 3 profile.',
  FAULT:'The fault generator sends to UDP port 4002. With best effort its packets enter the default buffer. The dedicated rule sends them to QFI 4 with a delay-critical 5QI 83 profile.'
};
function highlight(stream) {
  selected('path',stream);
  all('[data-packet]').forEach(el=>el.classList.toggle('active',el.dataset.packet===stream));
  all('[data-members]').forEach(el=>el.classList.toggle('active',el.dataset.members.split(' ').includes(stream)));
  $('.ev-policy').dataset.stream=stream;
  set('#ev-explain',explanations[stream]);
}
all('[data-path]').forEach(b=>b.onclick=()=>highlight(b.dataset.path));
highlight('FAULT');

const charts=all('.ev-chart');
const range=$('#ev-load');
let stream='FAULT', ix=loads.length-1, zoom=false;
const x0=46, right=17, y0=16, bottom=191;
function draw(svg,m) {
  const width=Math.max(252,Math.round(svg.getBoundingClientRect().width));
  const x=v=>x0+(width-x0-right)*v/40;
  const max = m ? (zoom ? 15 : 2000) : 100;
  const y=v=>bottom-v/max*(bottom-y0);
  const suffix=m?' ms':'%';
  const measure=m?3:0;
  const clip='ev-field-'+m;
  const active=series[stream][ix];
  const show=v=>m?fmt(v)+suffix:pct(v);
  const vals=svg.parentElement.querySelectorAll('.ev-key b');
  vals[0].textContent=show(active.base[measure]);
  vals[1].textContent=show(active.qos[measure]);
  svg.setAttribute('aria-label', names[stream]+', '+loads[ix]+' Mbps. Baseline '+vals[0].textContent+', QoS-aware '+vals[1].textContent+'.');
  svg.setAttribute('viewBox','0 0 '+width+' 222');
  const ticks=m?(zoom?[0,5,10,15]:[0,500,1000,1500,2000]):[0,25,50,75,100];
  let layer='<defs><clipPath id="'+clip+'"><rect x="'+(x0-5)+'" y="'+(y0-1)+'" width="'+(width-x0)+'" height="'+(bottom-y0+2)+'"/></clipPath></defs>';
  for (const v of ticks) layer+=`<path class="rule" d="M${x0} ${y(v)} H${x(40)}"/><text x="${x0-9}" y="${y(v)+4}" text-anchor="end">${v}${m?'':'%'}</text>`;
  for (const v of [0,10,20,30,40]) layer+=`<text x="${x(v)}" y="213" text-anchor="middle">${v}</text>`;
  layer+=`<path class="guide" d="M${x(loads[ix])} 5 V${bottom+6}"/>`;
  for(const side of ['qos','base']){
    const bound = k=>series[stream].map((r,i)=>[x(loads[i]),y(r[side][measure+k])]);
    const pts=bound(1).concat(bound(2).reverse()).map(p=>p.join(',')).join(' ');
    layer+='<polygon class="band '+side+'" clip-path="url(#'+clip+')" points="'+pts+'"/>';
  }
  for(const side of ['qos','base']){
    const coords=series[stream].map((r,i)=>[x(loads[i]),y(r[side][measure])]);
    layer+=`<g class="${side}"><polyline clip-path="url(#${clip})" points="${coords.map(p=>p.join(',')).join(' ')}"/>`;
    coords.forEach(([cx,cy],i)=>{
      if(cy>=y0-0.001) layer+=`<circle cx="${cx}" cy="${cy}" r="${i===ix?5:1.9}" class="${i===ix?'here':''}"/>`;
      else if(i===ix) layer+=`<path d="M${cx} 5 l-5 9 h10z" fill="currentColor"/>`;
    });
    layer+='</g>';
  }
  svg.innerHTML=layer;
}
function render(save=true) {
  const load=loads[ix];
  selected('class',stream);
  range.value=ix;
  range.setAttribute('aria-valuetext', load+' Mbps');
  $('#ev-prev').disabled=ix===0;
  $('#ev-next').disabled=ix===loads.length-1;
  set('#ev-value',load+' Mbps');
  set('#ev-load-title','All traffic at '+load+' Mbps');
  set('#ev-zoom',zoom?'Show full delay range':'Magnify delay · 0 to 15 ms');
  $('#ev-zoom').setAttribute('aria-pressed',String(zoom));
  set('#ev-zoom-note',zoom?'Values above 15 ms are clipped. The readout keeps the full value.':'Shading shows 95% confidence intervals. Select a point to change the load.');
  all('[data-row]').forEach(tr=>{
    const {base,qos}=series[tr.dataset.row][ix];
    tr.classList.toggle('current',tr.dataset.row===stream);
    [pct(base[0]),pct(qos[0]),fmt(base[3]),fmt(qos[3])].forEach((s,i)=>tr.cells[i+1].textContent=s);
  });
  const {base,qos,gain}=series[stream][ix];
  const ci=v=>pct(v[1])+' to '+pct(v[2])+' delivery and '+fmt(v[4])+' to '+fmt(v[5])+' ms mean delay.';
  $('#ev-ci').innerHTML=`<b>${stream} at ${load} Mbps · 95% bootstrap intervals</b><p>Baseline: ${ci(base)}<br>QoS-aware: ${ci(qos)}</p><p>Paired delivery difference: ${gain[0].toFixed(3)} percentage points (${gain[1].toFixed(3)} to ${gain[2].toFixed(3)}).</p>`;
  set('#ev-live',names[stream]+' at '+load+' Mbps. Baseline delivery '+pct(base[0])+', mean delay '+fmt(base[3])+' ms. QoS-aware delivery '+pct(qos[0])+', mean delay '+fmt(qos[3])+' ms.');
  charts.forEach(draw);
  if(save) {
    const url=new URL(location.href);
    url.searchParams.set('traffic',stream);
    url.searchParams.set('load',String(load));
    if(zoom) url.searchParams.set('zoom','1'); else url.searchParams.delete('zoom');
    if(url.href!==location.href)history.replaceState(history.state,'',url);
  }
}
function loadState(){
  const params=new URLSearchParams(location.search);
  const type=params.get('traffic');
  stream=Object.hasOwn(names,type)?type:'FAULT';
  ix=params.get('load')?loads.indexOf(Number(params.get('load'))):-1;
  if(ix<0)ix=loads.length-1;
  zoom=params.get('zoom')==='1';
  render(false);
}
range.oninput=()=>{ix=range.valueAsNumber;render()};
$('#ev-prev').onclick=()=>{ix=Math.max(0,ix-1);render()};
$('#ev-next').onclick=()=>{ix=Math.min(loads.length-1,ix+1);render()};
$('#ev-zoom').onclick=()=>{zoom=!zoom;render()};
$('#ev-reset').onclick=()=>{stream='FAULT';ix=loads.length-1;zoom=false;render()};
all('[data-class]').forEach(b=>b.onclick=()=>{stream=b.dataset.class;render()});
all('[data-example]').forEach(b=>b.onclick=()=>{
  const [type,x]=b.dataset.example.split(':');
  stream=type;ix=loads.indexOf(Number(x));zoom=false;render();
  if($('.ev-tools').getBoundingClientRect().width<700)$('#results .ev-tools').scrollIntoView({block:'start'});
});
let timer;
$('#ev-share').onclick=async()=>{
  render();
  const url=new URL(location.href);url.hash='results';
  try{await navigator.clipboard.writeText(url.href);set('#ev-share','Copied');clearTimeout(timer);timer=setTimeout(()=>set('#ev-share','Copy link'),2200)}
  catch{window.prompt('Copy this link',url.href)}
};
charts.forEach(svg=>svg.onclick=e=>{
  const r=svg.getBoundingClientRect();
  const v=(e.clientX-r.left-x0)*40/(r.width-right-x0);
  ix=loads.reduce((best,n,i)=>Math.abs(n-v)<Math.abs(loads[best]-v)?i:best,0);
  render()
});
root.classList.add('ready');
loadState();
window.addEventListener('popstate',loadState);
const resize=new ResizeObserver(()=>charts.forEach(draw));
resize.observe($('.ev-charts'));
const links=all('.ev-nav div a');
let current;
function nav(){
  const a=links.filter(a=>$(a.hash).getBoundingClientRect().top<=Math.min(200,innerHeight*.3)).at(-1)||links[0];
  if(a===current)return;
  current?.removeAttribute('aria-current'); current=a;
  a.setAttribute('aria-current','location');
  const bar=a.parentElement;
  bar.scrollLeft=a.offsetLeft-(bar.clientWidth-a.offsetWidth)/2;
}
window.addEventListener('scroll',nav,{passive:true});nav();
