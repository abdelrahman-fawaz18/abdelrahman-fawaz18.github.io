import { frames as data, walking } from '../data/wearable-motion.json';

const $=id=>document.getElementById(id)
const sv=(w,h,label,body)=>'<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'">'+body+'</svg>'
const tx=(x,y,t,size,c='#dae5dd',an='start',extra='')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+an+'" '+extra+'>'+t+'</text>'
const path=(d,c,w,extra='')=>'<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+extra+'/>'
const dot=(x,y,r,c,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+extra+'/>'
function board(plan){
  const defs='<defs><linearGradient id="upper" x2="1" y2="1"><stop stop-color="#397660"/><stop offset=".45" stop-color="#1e5c4a"/><stop offset="1" stop-color="#0d312d"/></linearGradient><linearGradient id="lower" x2=".7" y2="1"><stop stop-color="#374741"/><stop offset=".7" stop-color="#1e302b"/><stop offset="1" stop-color="#121e1b"/></linearGradient><linearGradient id="pin"><stop stop-color="#ffebc4"/><stop offset="1" stop-color="#be915c"/></linearGradient><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".83" fill="#c0f3df" fill-opacity=".14"/></pattern></defs>'
  // Coordinates use the board artwork’s 0.01 mm grid. Both views share these traces.
  const layer=up=>{
    const ratio=432/6500
    let b='<rect y="9" width="432" height="199.385" rx="8" fill="#081713" stroke="#a8d9c4" stroke-opacity=".3"/><rect width="432" height="199.385" rx="8" fill="url(#'+(up?'upper':'lower')+')" stroke="#bcead7" stroke-opacity=".8" stroke-width="1.5"/>'
    const groups=[[1479,923,20],[1479,1177,20],[859,3177,10],[3879,3177,4],[5641,3177,4]]
    const routes=up?[
    ['#c5f987','M1733 1177 V1831 L2383 2481 V3370 L2539 3526 H5791 L5895 3422 V3177 M3530 3526 L3879 3177'],
    ['#82e2c3','M1987 1177 V1527 L2637 2177 V3177 M2637 2177 H3369 L3899 2707 H4133 V3177 M4133 2707 L4332 2508 H5997 L6149 2660 V3177']
    ]:[
    ['#eaad70','M1479 923 H963 L901 985 V2146 L1359 2604 H4481 L4641 2764 V3177 M2963 2604 L3145 2786 V3177'],
    ['#ffdbac','M1479 1177 V1747 L1970 2238 H5481 L5641 2398 V3177 M2495 1177 V1517 L2655 1677 H6141 L6403 1939 V3416 L6293 3526 H3038 L2891 3379 V3177 M4531 3526 L4387 3382 V3177']
    ]
    let artwork=''
    for(const [color,d] of routes) artwork+=path(d,'#0d241f',130)+path(d,color,92)
    for(const [x,y,w,h] of [[1351,796,5072,508],[733,2987,2540,381],[3725,2987,1044,381],[5515,2987,1044,381]]){
      artwork+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="38" fill="#0c241f" stroke="#b6dcc9" stroke-opacity=".76" stroke-width="10"/>'
    }
    for(const [x,y,n] of groups){
      for(let i=0;i<n;i++){
        const cx=x+254*i
        if(n===20)artwork+=dot(cx,y,83,'url(#pin)')
        else artwork+='<path d="M'+(cx-50)+' '+(y-118)+'h100l34 34v168l-34 34h-100l-34 -34v-168z" fill="url(#pin)"/>'
        artwork+=dot(cx,y,n===20?44:46,'#061914')
      }}
    b+= '<g transform="scale('+ratio+') translate(-641 -677)">'+artwork+'</g>'
    let silk=(x,y,t,size=12)=>tx(x,y,t,size,'#e2efe7','middle','font-weight="600" letter-spacing="1.1"')
    b+=silk(239,up?74:90,'PI ZERO W   /   2 × 20',12.5)
    b+=silk(53,150,'MPU')+silk(up?248:231,up?109:149,'MLX')+silk(up?329:356,up?109:142,'MAX')
    return b}
  let s=defs+'<rect width="600" height="462" fill="url(#dots)"/>'
  if(!plan){
    s+=path('M162 37V210 M572 134V307 M32 176V349 M443 274V447','#92dbba77',1.6,'stroke-dasharray="4 6"')
    s+='<g transform="matrix(.95 .225 -.65 .695 162 210)">'+layer(false)+'</g><g transform="matrix(.95 .225 -.65 .695 162 37)">'+layer(true)+'</g>'
    s+=tx(360,34,'65 mm',18,'#eae6d8','middle','transform="rotate(13 360 34)"')+path('M170 22L316 56 M400 76L579 118 M168 28L172 16 M577 124L581 112','#eae6d8bb',1.2)
    s+=tx(63,73,'30 mm',17,'#eae6d8','middle','transform="rotate(-47 63 73)"')+path('M145 31L17 168 M140 26L150 36 M12 163L22 173','#eae6d8bb',1.2)
  }else{
    s+='<g transform="translate(120,13)">'+layer(true)+'</g><g transform="translate(120,244)">'+layer(false)+'</g>'
    s+=tx(8,83,'TOP',20,'#cdf19d')+tx(8,108,'I²C',16)+tx(8,317,'BOTTOM',20,'#ffbe83')+tx(8,342,'Power',16)
  }
  $('board').innerHTML=sv(600,462,'Two copper layers of the 65 by 30 millimeter board with Pi header and three sensor connectors',s)}
function segmented(id,act){let btns=Array.from($(id).querySelectorAll('button'));
  $(id).role='group';
  btns.forEach((btn,i)=>btn.onclick=()=>{btns.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
    act(i)})}
let trial=0,axis=0,channelOffset=0
const mint='#cbf29a',coral='#ffbd82',faint='#bacdc7'
// Display the selected channel and its precomputed lag coefficients.
function draw(){
  let file=Object.keys(data)[trial], {series,corr}=data[file], lag=+$('lag').value,b=series[channelOffset*3+axis],coeffs=corr[channelOffset*3+axis],r=coeffs[lag-1]
  let w=Math.round($('plot').getBoundingClientRect().width),h=w>450?265:222
  if(w<100)return
  let l=channelOffset?52:44,end=w-12,top=28,base=h-34,lo=Math.min(...b),hi=Math.max(...b),gap=(hi-lo)*.08
  lo-=gap;
  hi+=gap
  let x=i=>l+(end-l)*i/49,y=v=>base-(base-top)*(v-lo)/(hi-lo)
  let s='<rect x="'+x(45.5)+'" y="'+top+'" width="'+(end-x(45.5))+'" height="'+(base-top)+'" fill="#daece8" opacity=".09"/>'
  s+=tx(0,13,channelOffset?'Angular velocity · °/s':'Acceleration · g',12,faint)
  for(let i=0;i<=4;i++){let v=lo+(hi-lo)*i/4;
    s+=path('M'+l+' '+y(v)+' H'+end,'#ffffff23',1)+tx(l-7,y(v)+4,v.toFixed(channelOffset?1:(hi-lo<.1?3:2)),11.5,faint,'end')}
  for(let i of [1,10,20,30,40,50])s+=tx(x(i-1),base+18,i,12,faint,'middle')
  let line=vals=>vals.map((v,i)=>(i?'L':'M')+x(i)+' '+y(v)).join(' ')
  s+=path(line(b),'#b6d5c6',1.3,'opacity=".47"')+path(line(b.slice(0,46)),mint,2.3)+path(line(b.slice(lag,46)),coral,2,'stroke-dasharray="5 4"')
  s+=path('M'+x(45.5)+' '+top+' V'+base,'#d2ecda99',1,'stroke-dasharray="3 3"')
  s+=tx((l+end)/2,h-1,'Sample number',12,faint,'middle')
  let n=+$('point').value-1;
  s+=path('M'+x(n)+' '+top+'V'+base,'#e9e2d077',1,'stroke-dasharray="2 4"')+dot(x(n),y(b[n]),4.4,'#e4f9af','stroke="#163326" stroke-width="1.7"')
  $('pointval').value=(n+1)+'  /  '+b[n].toFixed(channelOffset?1:3)+(channelOffset?' °/s':' g')
  $('plot').innerHTML=sv(w,h,'Wrist signal and lagged copy for '+file,s)
  let limit=Math.max(.2,Math.ceil(10*Math.max(...coeffs.map(Math.abs)))/10),cs=path('M0 62H310','#dfe5df80',1)+path('M0 9H310 M0 115H310','#ffffff29',1,'stroke-dasharray="2 4"')
  cs+=tx(314,13,limit.toFixed(1),11.5,faint)+tx(314,66,'0',11.5,faint)+tx(314,119,'−'+limit.toFixed(1),11.5,faint)
  coeffs.forEach((v,i)=>{let a=22*i+5;
    cs+='<rect x="'+a+'" y="'+(62-Math.max(0,53*v/limit))+'" width="13" height="'+Math.max(1,Math.abs(53*v/limit))+'" rx="2.7" fill="'+(lag===i+1?coral:'#8ed8bd')+'" opacity="'+(lag===i+1?1:.63)+'"/>'+tx(a+6.5,135,i+1,12,lag===i+1?coral:faint,'middle')})
  $('bars').innerHTML=sv(345,148,'Pearson correlations at lags 1 through 14',cs)
  $('coeff').textContent=r.toFixed(4)
  $('amount').value=lag+' / 14'
  $('record').textContent=file+' ↗'
  $('record').href='https://github.com/abdelrahman-fawaz18/wearable-fall-detection/blob/main/data/frames/'+encodeURIComponent(file)
  $('pairs').textContent=(46-lag)+' pairs on axis '+'XYZ'[axis]+'. Compare samples 1 to '+(46-lag)+' with '+(lag+1)+' to 46.'
}
segmented('views',i=>board(i));
board(0)
segmented('trials',i=>{trial=i;
  draw()});
segmented('motion-channel',i=>{channelOffset=i;
  draw()});
segmented('axes',i=>{axis=i;
  draw()});
$('lag').oninput=draw;
$('point').oninput=draw;
new ResizeObserver(draw).observe($('plot'));
draw()



// Interactive presentation for the archived walking and temperature records
const axisInk=[mint,coral,'#92caff']
const slider=$('rowChoice'), timeEnd=walking.at(-1)[0], prints=document.querySelectorAll('.readouts td')
slider.max=timeEnd;
slider.step=0.1;
slider.value=40
let sampleCursor=walking.findIndex(row=>row[0]>=40)
function seekSample(t){
  let at=walking.findIndex(r=>r[0]>=t)
  if(at<0)at=walking.length-1
  if(at>0 && Math.abs(walking[at-1][0]-t)<Math.abs(walking[at][0]-t))at--
  sampleCursor=at;
  readPoint()
}
function readPoint(){
  let n=sampleCursor, r=walking[n];
  slider.value=r[0];
  slider.setAttribute('aria-valuetext',r[0].toFixed(1)+' seconds, row '+(n+1))
  $('moment').textContent=r[0].toFixed(1)+' s'
  $('rowNum').textContent='Row '+(n+1)
  prints.forEach((el,i)=>el.textContent=r[i+1].toFixed(2))
  for(let id of ['accChart','gyrChart']){
    let el=$(id), cursor=el.querySelector('.hair')
    if(!cursor)continue
    cursor.setAttribute('transform','translate('+(38+(el._w-49)*r[0]/timeEnd)+' 0)')
    cursor.querySelectorAll('circle').forEach((dot,i)=>dot.setAttribute('cy',el._y(r[el._key+i])))
  }
}
function drawWalking(){
  let w=Math.round($('accChart').getBoundingClientRect().width)
  if(w<130)return
  ;['accChart','gyrChart'].forEach((id,k)=>{
    let el=$(id),h=Math.round(el.getBoundingClientRect().height),bottom=h-(k?24:8),limit=k?180:15
    el._key=k?4:1;
    el._w=w
    let x=t=>38+(w-49)*t/timeEnd,y=v=>8+(bottom-8)*(1-v/limit)/2
    el._y=y
    let s=''
    for(let t of (w<440?[0,30,60,90]:[0,15,30,45,60,75,90])){
      s+=path('M'+x(t)+' 7V'+bottom,'#ffffff1c',1)
      if(k)s+=tx(x(t),h-6,t,12,faint,'middle')
    }
    for(let v of (k?[-150,0,150]:[-12,0,12]))s+=path('M38 '+y(v)+'H'+(w-11),v?'#ffffff20':'#ffffff4d',1)+tx(31,y(v)+4,v,12,faint,'end')
    for(let i of [2,1,0])s+=path(walking.map((r,j)=>(j?'L':'M')+x(r[0]).toFixed(1)+' '+y(r[el._key+i]).toFixed(2)).join(' '),axisInk[i],w<380?1:1.25,'opacity=".92"')
    s+='<g class="hair">'+path('M0 8V'+bottom,'#f3fff5',1.3,'stroke-dasharray="4 3"')+axisInk.map(c=>dot(0,0,3.75,c,'stroke="#193a28" stroke-width="1.2"')).join('')+'</g>'
    el.innerHTML=sv(w,h,k?'Angular velocity in degrees per second':'Acceleration in meters per second squared',s)
  })
  readPoint()
}
for(let el of document.querySelectorAll('.walkplot'))el.addEventListener('click',e=>{
  if(e.target.closest('text')||!getSelection().isCollapsed)return
  let time=(e.clientX-el.getBoundingClientRect().left-38)/(el._w-49)*timeEnd
  seekSample(time)
})
slider.addEventListener('input',()=>seekSample(+slider.value))
slider.addEventListener('keydown',e=>{
  let delta=({ArrowLeft:-1,ArrowDown:-1,ArrowUp:1,ArrowRight:1})[e.key]
  if(!delta)return;
  e.preventDefault()
  sampleCursor=Math.max(0,Math.min(walking.length-1,sampleCursor+delta));
  readPoint()
})
new ResizeObserver(drawWalking).observe($('walking-graph'))
drawWalking()
const popup=$('monitor-dialog')
let moving,home,openBtn
document.querySelectorAll('[data-expand]').forEach(btn=>btn.onclick=()=>{
  openBtn=btn;
  moving=$(btn.dataset.expand)
  home=document.createElement('div')
  home.style.minHeight=moving.offsetHeight+'px'
  moving.replaceWith(home);
  $('monitor-content').append(moving)
  popup.showModal()
  if(moving.id==='walk-panel')drawWalking()
})
$('close-monitor').onclick=()=>popup.close()
popup.onclick=e=>{if(e.target===popup)popup.close()}
popup.onclose=()=>{home.replaceWith(moving);
  openBtn.focus({preventScroll:true});
  if(moving.id==='walk-panel')drawWalking()}
// The first two plots share a scale. The walking excerpt converts m/s² to g.
function minis(){
  const trials=[['trace-fall',data['FALL FRW 1.csv'].series[0],coral],['trace-rest',data['LIE 1.csv'].series[0],mint],['trace-walk',walking.filter(r=>r[0]>=22&&r[0]<=28).map(r=>[r[0]-22,r[1]/9.80665]),'#92caff']]
  trials.forEach(([id,a,c],k)=>{
    let w=Math.round($(id).getBoundingClientRect().width),h=135
    if(w<150)return
    let l=53,r=w-9,y=v=>k===2?14+98*(.15-v)/.7:14+98*(6.5-v)/8
    let s=(k===2?[0,-.2,-.4]:[6,3,0]).map(v=>tx(l-9,y(v)+4,v+' g',12,faint,'end')+path('M'+l+' '+y(v)+'H'+r,'#ffffff29',1)).join('')
    let d=a.map((v,i)=>(i?'L':'M')+(l+(r-l)*(k===2?v[0]/6:i/49)).toFixed(2)+' '+y(k===2?v[1]:v).toFixed(2)).join(' ')
    s+=path(d,c,2.1)+tx(l,131,k===2?'22 s':'0 s',12,faint)+tx(r,131,k===2?'28 s':'1 s',12,faint,'end')
    if(k===0)s+=dot(l+(r-l)*26/49,y(a[26]),4,c,'stroke="#183126" stroke-width="1.6"')
    $(id).innerHTML=sv(w,h,['Forward fall','Lying down','Walking'][k]+' X acceleration',s)
  })
}
new ResizeObserver(minis).observe($('trace-fall'));
minis()

const nav=document.querySelector('.cc-nav div'),links=Array.from(nav.children),areas=[...document.querySelectorAll('.wrist .cc-section')]
let last=-1;
function choose(){let index=0;
  areas.forEach((entry,i)=>{if(entry.getBoundingClientRect().top<132)index=i});
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)index=areas.length-1;
  if(last===index)return;
  last=index;
  links.forEach((a,i)=>{if(index===i){a.setAttribute('aria-current','location');
      nav.scrollTo({left:a.offsetLeft-nav.clientWidth/2+a.offsetWidth/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',choose,{passive:true});
choose()
