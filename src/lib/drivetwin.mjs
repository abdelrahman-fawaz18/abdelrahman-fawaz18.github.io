import { tech } from './drivetwin-tools.mjs';
import fs from 'node:fs';
import path from 'node:path';

// The public player and these figures read the same immutable recordings.
const recording = name => JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/demos/drivetwin/cases/montreal', name+'.json'),'utf8'));
const intro = recording('common');
export const legs = ['charge','continue'].map(name => {
  const leg=recording(name);
  const samples = [...intro.frames, ...leg.frames].map(([second,values],index)=>{
    if(second !== index+1) throw Error('Unexpected DriveTwin sample interval');
    return +(values[5]*100).toFixed(6);
  });
  return {samples, summary:leg.summary};
});
export const routes = [
 ['Montréal','Gare Centrale to Parc La Fontaine',3.51,4,0.266],
 ['Montréal','Mount Royal to Côte-des-Neiges',3.96,4,0.010],
 ['Montréal','Lachine to Sainte-Anne-de-Bellevue',24.79,15,0.028],
 ['Ottawa','Parliament Hill to Carleton University',4.76,5,0.063],
 ['Ottawa',"ByWard Market to Place d’Orléans",16.04,13,0.143],
 ['Ottawa','Kanata to Ottawa city center',23.05,9,0.092],
 ['Vancouver region','Waterfront Station to UBC',11.13,12,0.028],
 ['Vancouver region','Waterfront via Stanley Park to English Bay',9.27,3,0.179],
 ['Vancouver region','New Westminster to Burnaby Mountain',17.66,8,0.318],
 ['Vancouver region','Richmond via Steveston and UBC to Burnaby Mountain',58.98,24,0.471]
];
const paper='#f5ede7',dim='#c4c7cf',mint='#7de3c8',blue='#95c9ff',gold='#ffcc84',lilac='#d4b5ff',line='#46505c',bg='#181e26';
const text=(x,y,s,c=paper,z=17,a='start',w=550)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'" font-weight="'+w+'" text-anchor="'+a+'">'+s+'</text>';
const brandText=(x,y,s,c,z,w)=>{
  const words=s.split(/(SUMO|TraCI|SQLite|MQTT|PostgreSQL|React)/g);
  return text(x,y,words.map(t=>Object.hasOwn(tech,t)?'<tspan fill="'+paper+'" font-weight="720">'+t+'</tspan>':t).join(''),c,z,'middle',w)
};
const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const stroke=(d,c=line,w=1,dash='')=>'<path d="'+d+'" stroke="'+c+'" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="'+w+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const point=(x,y,c,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+bg+'" stroke-width="2"/>';
const fig=(w,h,desc,markup,solid=false)=>'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+desc+'" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" font-family="DM Sans, Segoe UI, Arial, sans-serif"><title>'+desc+'</title>'+(solid?box(0,0,w,h,bg,18):'')+markup+'</svg>';
export function deliveryPath(compact=false, solid=false) {
  const w=compact?320:880, left=compact?26:175, right=w-left, mid=w/2, size=compact?14:18;
  const center=(y,label,color)=>text(mid,y,label,color,size,'middle');
  const chart=[
    text(compact?2:left,28,'Vehicle queue',paper,size+2,compact?'start':'middle',650),
    text(compact?w-2:right,28,'Server',paper,size+2,compact?'end':'middle',650),
    stroke(`M${left} 42V193 M${right} 42V193`,'#697886',1.5),
    center(63,'Connection lost',gold),
    stroke(`M${left} 76H${mid-15}`,gold,2,'5 6'), point(left,76,gold),
    stroke(`M${mid-5} 71l10 10m0 -10l-10 10`,gold,2.5),
    center(117,'Resend original packet',blue),
    stroke(`M${left} 130H${right}m-10 -6l10 6 -10 6`,blue,2), point(left,130,blue),
    center(171,'Receipt after database commit',mint),
    stroke(`M${right} 184H${left}m10 -6l-10 6 10 6`,mint,2), point(right,184,mint)
  ];
  if(!compact) chart.push(text(left-17,81,'Keep packet',dim,17,'end'),
    text(right+17,135,'Save readings',dim,17),text(left-17,189,'Remove packet',dim,17,'end'));
  return fig(w,217,'The vehicle keeps the packet during an outage. After reconnection, it resends the packet and removes it only when the server confirms storage.',chart.join(''),solid);
}

const icons=[
 'M3 10l2-5q.4-1 2-1h10q1.6 0 2 1l2 5 1 2v6H2v-6l1-2Z M3 10h18M3 18v2h3v-2M18 18v2h3v-2M5 14h2m10 0h2',
 'M3 4H21V11H3Z M3 14H21V21H3Z M7 7.5H8 M7 17.5H8 M14 7.5H17 M14 17.5H17',
 'M3 3V21H21 M6 14L10 10 14 12 21 4 M15 4H21V10',
 'M4 6C4 1 20 1 20 6V18C20 23 4 23 4 18Z M4 6C4 11 20 11 20 6 M4 12C4 17 20 17 20 12',
 'M5 5L12 2 19 5V12Q19 18 12 22Q5 18 5 12Z M9 12L11 14 16 9',
 'M2 4H22V17H2Z M12 17V21 M7 21H17 M6 12L9 9 13 12 18 7',
 'M13 2L4 14H11L10 22 20 9H13Z',
 'M2 17H7L11 5 15 19 18 11H22'
];
export const components=[
 ['SUMO','TraCI adapter'],['SQLite','Vehicle outbox'],['Ingestion','Validate packet'],['PostgreSQL','Commit readings'],
 ['Command API','One-use grant'],['React dashboard','Operator review'],['Charging Advisor','Select bay and target'],['Energy Forecast','Route and battery']
];
export function architecture(solid=false) {
 let s='';
 const piece=(k,x)=>'<g data-part="'+k+'">'+x+'</g>';
 const arr=(x,y,dir,c)=>stroke(dir==='up'?'M'+(x-6)+' '+(y+7)+'l6 -7 6 7':dir==='down'?'M'+(x-6)+' '+(y-7)+'l6 7 6 -7':'M'+(x-dir*8)+' '+(y-6)+'l'+(dir*8)+' 6 '+(-dir*8)+' 6',c,2.5);
 for(const [i,[name,detail]] of components.entries()){
   const x=20+288*(i%4),y=i<4?54:288,c=[mint,mint,blue,blue,gold,lilac,lilac,blue][i];
   s+=piece(['both','data','data','data','act','act','act','both'][i],
     '<g transform="translate('+x+' '+y+')"><rect width="224" height="114" rx="17" stroke="'+c+'" stroke-opacity=".42" fill="'+c+'" fill-opacity=".075"/>'+
     '<g transform="translate(99 13)">'+stroke(icons[i],c,1.85)+'</g>'+brandText(112,65,name,c,21,680)+brandText(112,91,detail,paper,17,480)+'</g>');
 }
 for(let i=0;i<3;i++){
   let x=246+i*288;
   s+=piece('data',stroke('M'+x+' 111h58',blue,2.5)+arr(x+58,111,1,blue));
   s+=piece('act',stroke('M'+x+' 345h58',lilac,2.5)+arr(x,345,-1,lilac));
 }
 s+=piece('data',text(20,30,'VEHICLE TELEMETRY',mint,15,'start',700)+brandText(563,96,'MQTT',blue,15,600)+
  stroke('M950 170v32q0 12 -12 12H432q-12 0 -12 -12V172',mint,2.4,'6 7')+arr(420,172,'up',mint)+brandText(685,242,'Storage receipt via ingestion and MQTT',mint,18,560)+
  stroke('M1049 170V285',blue,2.5)+arr(1049,285,'down',blue)+text(1034,266,'Read API',blue,16,'end'))
 s+=piece('act',stroke('M118 286V172',gold,2.5)+arr(118,172,'up',gold)+text(135,221,'Apply stop',gold,17)+text(135,245,'via adapter',dim,16)+
 text(20,437,'CHARGING CONTROL',gold,15,'start',700)+text(1108,437,'Battery and motion readings confirm the effect.',dim,17,'end'))
 return fig(1128,461,'SUMO and the vehicle queue send readings to PostgreSQL. The forecast and advisor inform an operator-approved charging command.',s,solid)
}
export function battery(narrow=false,solid=false){
 const w=narrow?360:896,h=narrow?265:364,x0=narrow?42:61,x1=w-(narrow?21:39),y0=solid?78:35,y1=h-46;
 const x=s=>x0+s*(x1-x0)/696,y=v=>y0+(12.16-v)*(y1-y0)/2.81,sz=narrow?13:17;
 let s=solid?text(28,34,'Battery charge during the Montréal trip',paper,23,'start',680)+text(532,34,'With a stop',mint,17)+stroke('M490 28h30',mint,4)+text(718,34,'Without a stop',gold,17)+stroke('M674 28h30',gold,4,'6 5'):'';
 s+=box(x0,y(10),x1-x0,y1-y(10),'#ffb4620c')+box(x(163.2),y0,x(263.6)-x(163.2),y1-y0,'#75ffcf18',3);
 for(const v of [10,11,12])s+=stroke('M'+x0+' '+y(v)+'H'+x1,v===10?'#ebe8e4':line,v===10?1.4:1,v===10?'5 6':'')+text(x0-9,y(v)+5,v+'%',dim,sz,'end');
 s+=text(x(213),y0-11,'Charging',mint,sz,'middle')+text(x1-2,y(10)-9,'Reserve',paper,sz,'end');
 for(const [i,label] of [[0,'0:00'],[180,'3:00'],[360,'6:00'],[540,'9:00'],[696,'11:36']]){
   s+=text(x(i),h-17,label,dim,sz,'middle')
 }
 for(const k of [1,0]){
  const samples=legs[k].samples,c=k?gold:mint;
  s+=stroke(samples.map((v,i)=>(i?'L':'M')+x(i+1).toFixed(2)+' '+y(v).toFixed(2)).join(''),c,narrow?2.5:3.5,k?'7 5':'')+point(x(samples.length),y(samples.at(-1)),c,narrow?4:6);
 }
 s+=text(x(516)+10,y(9.62)+5,'8:36',gold,sz)
 if(!solid)s+='<g class="tracker" data-bounds="'+[x0,x1,y0,y1].join(',')+'"></g>'
 return fig(w,h,'Battery state of charge. The trip without a stop crossed 10% at 6 minutes 14 seconds. The bus with a stop stayed above reserve.',s,solid)
}
export function errors(){
 let s=text(32,41,'Maximum arrival-charge error by journey',paper,24,'start',700)+text(32,70,'Seven forecasts per route  ·  absolute error in percentage points',dim,17)
 for(let [i,[region,name,,,error]] of routes.entries()){
   const y=119+i*44+(i>2?24:0)+(i>5?24:0),c=[mint,blue,lilac][i<3?0:i<6?1:2],end=490+error*620;
   if([0,3,6].includes(i))s+=text(32,y-22,region,c,16,'start',700)
   s+=text(32,y+6,name,paper,16)+stroke('M490 '+y+'h310',line,1.2)+stroke('M490 '+y+'H'+end,c,3)+point(end,y,c,6)+text(879,y+6,error.toFixed(3),c,18,'end',660)
 }
 return fig(910,600,'Largest absolute arrival-charge error by route for ten SUMO journeys.',s,true)
}
