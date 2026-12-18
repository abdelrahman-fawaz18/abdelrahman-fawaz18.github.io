// Motion runs on a reading clock and has no interaction with the deployment.
(()=>{
 const panel=document.querySelector('.netblock'), $=s=>panel.querySelector(s);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width:830px)');
 const paths=[...panel.querySelectorAll('[data-mode]')], notes=[...panel.querySelectorAll('[data-note]')];
 const play=$('.dv-switch'),prev=$('.dv-prev'),next=$('.dv-next'),speed=$('.dv-speed'),close=$('.dv-close');
 const detail=$('.dv-detail'),list=$('.dv-list'),infoBox=$('#dv-info'),directory=$('#dv-directory');

// Each row describes the message on screen or the local operation in progress.
// Event duration is chosen for readability. A leading minus reverses a route.
const chapters=[
{title:'Deployment',events:[
['Create the network','Controller','Linux host','@all',
 'The controller creates the isolated networks and records which containers and volumes belong to this deployment.',
 'The run holds a lease so a second run cannot change the same resources. The controller checks ownership again during cleanup.'],
['Start the core services','Open5GS','5G core','@upf',
 'The subscriber database, network function registry (NRF) and user plane function (UPF) start first.',
 'Packet capture at the UPF starts before session setup so the analyzer can follow PFCP signaling and the resulting GTP-U traffic.'],
['Provision the subscriber','Subscriber data','UE profile and core','@ue server',
 'The controller provisions a subscriber matching the device profile and starts the private data network.',
 'The data network name internet selects the private IPv4 service. The controller checks that the database contains the matching subscription.'],
['Bring the control plane online','Open5GS','5G core','@amf smf',
 'The supporting services and SMF start before the AMF accepts connections from the radio site.',
 'The SCP routes service requests. AUSF, UDM and UDR support authentication and subscriber data. NSSF and PCF support selection and policy. The controller also starts the N2 capture at the AMF.']
]},
{title:'Transport',events:[
['Hello','OSPF · Area 0','Site router ↔ Core router','hello',
 'The routers exchange Hello packets on both links to discover each other and confirm two-way communication.',
 'FRRouting runs OSPF on p0 and p1. The site and core LANs are passive. Both transit links form adjacencies even though only one carries subscriber traffic.'],
['Database Description','OSPF · Area 0','Site router ↔ Core router','hello',
 'The routers compare summaries of their link-state databases to identify missing or older information.',
 'Database Description packets carry advertisement headers. A router can ask for a newer advertisement with a Link State Request.'],
['Link State Update','OSPF · Area 0','Site router ↔ Core router','hello',
 'The routers exchange link-state advertisements so each can calculate a route to the remote network.',
 'The site router advertises the base station network, 10.64.0.0/24. The core router advertises 172.28.0.0/24. Link State Acknowledgments confirm receipt.'],
['Verify primary and backup routes','Route check','Both routers','@site core',
 'Both adjacencies reach Full. The controller checks that each router prefers the primary path.',
 'The primary link costs 10 and the backup costs 100. The controller checks both Linux forwarding tables before starting the radio.']
]},
{title:'Radio access',events:[
['NG Setup Request','NGAP · N2','gNB → AMF','n2',
 'The base station advertises its identity, tracking area and supported network to the AMF.',
 'The gNB reaches the AMF through both routers. The N2 capture checks the advertised PLMN 999-70, tracking area 1 and service type 1. NGAP uses SCTP port 38412.'],
['NG Setup Response','NGAP · N2','AMF → gNB','-n2',
 'The AMF accepts the radio site. The gNB can now relay subscriber signaling to the core.',
 'The N2 analyzer checks the return direction and confirms a successful outcome for the NG Setup procedure. This exchange establishes the site connection before the UE registers.'],
['Cell synchronization','NR · RFsim','gNB → UE','-radio',
 'The device finds the simulated cell and synchronizes with its radio timing.',
 'The OAI modems exchange digital radio samples over TCP 4043. The configured cell uses band n78, time-division duplexing and 106 physical resource blocks.'],
['Random access preamble','NR · PRACH','UE → gNB','radio',
 'The device sends a preamble to request an opportunity to transmit on the uplink.',
 'This is the first transmission in contention-based random access. The radio log records successful contention resolution later in the procedure.'],
['Random Access Response','NR · MAC','gNB → UE','-radio',
 'The gNB supplies timing adjustment and an uplink grant for the device’s next transmission.',
 'The uplink grant gives the device resources to transmit its connection request. The exchange still takes place entirely on the simulated radio link.'],
['RRCSetupRequest','NR · RRC','UE → gNB','radio',
 'The device requests a radio control connection so it can send its registration signaling.',
 'The UE sends this request using the initial uplink grant. The gNB terminates RRC signaling at the radio site.'],
['RRCSetup','NR · RRC','gNB → UE','-radio',
 'The gNB configures the first dedicated signaling bearer for the device.',
 'Signaling radio bearer 1 carries the next RRC exchange and the initial NAS message for the core.'],
['RRCSetupComplete','NR · RRC','UE → gNB','radio',
 'The device confirms the radio connection and includes its NAS Registration Request.',
 'The gNB receives the RRC message and forwards its enclosed registration information to the AMF in the next exchange.']
]},
{title:'Registration',events:[
['Initial UE Message','NGAP · N2','gNB → AMF','n2',
 'The gNB forwards the device’s Registration Request to the AMF along with its location information.',
 'The registration request is a NAS message between the UE and the AMF. On this leg the gNB packages it inside NGAP and sends it over N2.'],
['Authentication Request','NAS · N1','AMF → UE','-nas',
 'The AMF sends an authentication challenge through the gNB so the device can prove its subscriber identity.',
 'The core’s authentication and subscriber services supply the authentication material. The device uses its provisioned credentials to check the network and calculate a response.'],
['Authentication Response','NAS · N1','UE → AMF','nas',
 'The device returns its response to the challenge. The core checks it against the expected result.',
 'The analyzer looks for an Authentication Request followed by an Authentication Response before the security procedure begins.'],
['Security Mode Command','NAS · N1','AMF → UE','-nas',
 'The AMF tells the device which security algorithms to use for NAS signaling.',
 'The recorded configuration uses NIA2 for integrity and NEA0 for null ciphering. Integrity protection is active and the payload remains unciphered.'],
['Security Mode Complete','NAS · N1','UE → AMF','nas',
 'The device confirms that it has applied the NAS security settings.',
 'This exchange concerns signaling between the device and the AMF. The gNB establishes a separate security context for the radio connection.'],
['Initial Context Setup Request','NGAP · N2','AMF → gNB','-n2',
 'The AMF supplies the device context and security information the gNB needs to configure radio access.',
 'The initial context links the UE to its access signaling identifiers at the gNB and AMF. A later PDU session procedure establishes forwarding for application traffic.'],
['SecurityModeCommand','NR · RRC','gNB → UE','-radio',
 'The base station activates the selected radio security configuration for this device.',
 'The gNB and UE use RRC to set up access-stratum security. The radio analyzer checks the selected integrity and ciphering algorithms in the UE log.'],
['SecurityModeComplete','NR · RRC','UE → gNB','radio',
 'The device confirms the radio security configuration to the base station.',
 'The UE log records the completion of this radio procedure independently of the NAS Security Mode Complete sent to the AMF.'],
['Registration Accept','NAS via RRC','gNB → UE','-radio',
 'The gNB delivers the AMF’s acceptance to the device over the radio connection.',
 'The registration decision belongs to the AMF. This step shows the final radio leg carrying the NAS acceptance. The device still needs a PDU session to send IP traffic.'],
['Registration Complete','NAS · N1','UE → AMF','nas',
 'The device acknowledges the registration. The AMF now has a registered subscriber.',
 'The radio analyzer checks for Registration Complete in the device log and verifies the matching registration in the AMF log.']
]},

{title:'PDU session',events:[
['PDU Session Establishment Request','NAS · N1','UE → AMF','nas',
 'The device requests an IPv4 session for the private data network. The AMF selects the SMF.',
 'The UE sends its session management request inside uplink NAS transport. The AMF passes the session information to the SMF. The configured data network name is internet.'],
['Create SM Context Request','SBI · Nsmf','AMF → SMF','sbi',
 'The AMF passes the subscriber’s request to the SMF, which creates the session context.',
 'The SMF uses the subscriber context and requested data network to prepare the IPv4 session and select the UPF.'],
['Create SM Context Response','SBI · Nsmf','SMF → AMF','-sbi',
 'The SMF returns a reference to the new context so the AMF can identify it in later requests.',
 'The AMF uses this context reference when it reports the base station’s downlink tunnel information.'],
['Session Establishment Request','PFCP · N4','SMF → UPF','n4',
 'The SMF asks the UPF to create forwarding state for the subscriber and allocate the uplink tunnel endpoint.',
 'The SMF sends PFCP over UDP 8805. The session analyzer checks the data network name and pairs each PFCP transaction with its response by sequence number.'],
['Session Establishment Response','PFCP · N4','UPF → SMF','-n4',
 'The UPF accepts the session and returns the tunnel identifier it will use to receive uplink packets.',
 'The UPF supplies the uplink F-TEID. The analyzer compares its tunnel endpoint identifier (TEID) with the value in the following NGAP resource setup request.'],
['N1N2 Message Transfer','SBI · Namf','SMF → AMF','-sbi',
 'The SMF supplies the session acceptance for the device and the UPF tunnel information for the gNB.',
 'The AMF forwards the N1 information toward the UE and the N2 session information to the gNB. The UPF’s address and uplink TEID identify the destination for uplink traffic.'],
['PDU Session Resource Setup Request','NGAP · N2','AMF → gNB','-n2',
 'The AMF gives the gNB the UPF address and uplink TEID so it can send subscriber packets over N3.',
 'The setup request identifies the PDU session and the UPF at 172.28.0.19. The analyzer checks the same session identifier in the request and response.'],
['PDU Session Establishment Accept','NAS via RRC','gNB → UE','-radio',
 'The gNB relays the core’s acceptance to the device as it configures the data radio bearer.',
 'The acceptance supplies the IPv4 address. The controller compares that address with the one on the device tunnel, oaitun_ue1. The observed device address was 10.60.0.2.'],
['RRCReconfigurationComplete','NR · RRC','UE → gNB','radio',
 'The device confirms that it has applied the radio bearer configuration.',
 'The radio bearer carries the device’s packets across the simulated radio link. The gNB maps those packets to the N3 tunnel on the transport side.'],
['PDU Session Resource Setup Response','NGAP · N2','gNB → AMF','n2',
 'The gNB reports the address and tunnel identifier it will use to receive downlink packets.',
 'The gNB at 10.64.0.2 provides the downlink TEID. The UPF needs this identifier to send return traffic to the correct tunnel at the base station.'],
['Update SM Context Request','SBI · Nsmf','AMF → SMF','sbi',
 'The AMF passes the gNB’s downlink tunnel information to the SMF.',
 'The SMF now has the remote endpoint it needs for the downlink forwarding rule.'],
['Session Modification Request','PFCP · N4','SMF → UPF','n4',
 'The SMF installs the gNB address and downlink TEID in the UPF’s forwarding rule.',
 'For return traffic, the UPF creates an outer GTP-U header. The analyzer compares the TEID in the PFCP Outer Header Creation field with the one offered by the gNB on N2.'],
['Session Modification Response','PFCP · N4','UPF → SMF','-n4',
 'The UPF confirms the change. Each tunnel endpoint now has the identifier needed to send in its direction.',
 'The analyzer verifies that the PFCP response matches the modification request and that the UPF accepted the change.'],
['Update SM Context Response','SBI · Nsmf','SMF → AMF','-sbi',
 'The SMF acknowledges the session update. The controller can now verify the end-to-end route.',
 'The UE has an IPv4 address, and the gNB and UPF have the forwarding state required for the packet exchange.']
]},
{title:'Packet path',events:[
['Verify the service path','Route check','UE and server','@ue upf server',
 'The controller checks that requests enter the device tunnel and the server’s reply returns through the UPF.',
 'The device route must use oaitun_ue1. The server must send return traffic via 10.62.0.2 on N6. These checks prevent a shortcut through the host.'],
['Start the traffic probe','Controller','UE and server','@ue server',
 'The C++ sender binds its socket. The controller verifies the echo listener and all capture points before releasing the first request.',
 'The sender shares the UE namespace. Captures cover the device tunnel, both ends of both transport links, the AMF, the UPF and the server.'],
['UDP echo request','IPv4 · Radio','UE → gNB','radioUp',
 'The probe sends a numbered request. Its 128-byte payload becomes a 156-byte IPv4 packet with the UDP and IP headers.',
 'The sender records the send time using the device’s monotonic clock. The run ID and sequence number identify the exchange across captures.'],
['Uplink G-PDU','GTP-U · N3','gNB → UPF','n3',
 'The gNB adds the UPF’s uplink TEID and tunnel headers. Both routers forward the 200-byte packet on the primary path.',
 'The outer IPv4 header adds 20 bytes, UDP adds 8 and GTP-U adds 16. The routers forward from 10.64.0.2 to 172.28.0.19 over UDP 2152. The outline around the marker represents encapsulation.'],
['UDP request delivered','IPv4 · N6','UPF → Server','n6',
 'The UPF removes the tunnel headers and forwards the original 156-byte packet to the private echo server.',
 'The inner packet retains the device source address. The server at 10.62.0.10 listens on UDP 46000 and validates the sender and request format.'],
['UDP echo reply','IPv4 · N6','Server → UPF','-n6',
 'The server returns the same payload to the device address. The return route sends the packet to the UPF.',
 'The echo server checks the run ID, sequence range, peer and message format. The payload is unchanged so the sender can compare every byte.'],
['Downlink G-PDU','GTP-U · N3','UPF → gNB','-n3',
 'The UPF adds the gNB’s downlink TEID. The encapsulated reply crosses the same two routers in reverse.',
 'The UPF sends the outer packet to 10.64.0.2. The downlink tunnel identifier comes from the gNB’s resource setup response and the SMF’s PFCP modification.'],
['UDP reply delivered','IPv4 · Radio','gNB → UE','-radioUp',
 'The gNB removes the tunnel headers and delivers the reply to the device over the radio bearer.',
 'The sender timestamps receipt before validating the expected peer and the echoed payload. The two socket timestamps give the round-trip time.']
]},
{title:'Verification',events:[
['Match the echo','C++ probe','UE','@ue',
 'The probe matches the reply to its request, checks every byte and records the first valid round-trip time.',
 'One exchange is shown here. During the uninterrupted runs, the probe repeats the exchange at 100 ms intervals. A duplicate reply cannot replace a missing sequence number.'],
['Close the captures','Controller','Capture points','@ue site core amf upf server',
 'After the workload finishes, the controller stops the captures and checks for dropped packets at each capture socket.',
 'Packet identity is checked independently of capture frame numbers. Each capture has its own frame sequence.'],
['Release the deployment','Controller','Linux host','@all',
 'The controller removes the resources owned by this run and retains the records for analysis.',
 'The cleanup process checks resource identities against the lease. A separate supervisor can release the resources if the original controller exits early.'],
['Verify the recorded path','Offline analysis','N2, N4 and N3 captures','@amf smf upf',
 'The analyzer matches tunnel IDs across signaling and traffic, then checks the same request and reply at both routers and both endpoints.',
 'The N2 setup messages and N4 forwarding instructions establish which TEID belongs to each direction. The Python analyzer also compares the original payload with the captured bytes at the UE, routers, UPF and server.']
]}];

 const wide={
  nodes:{ue:[59,115,40,58],gnb:[228,115,54,56],site:[372,115,53,39],core:[592,115,53,39],
    amf:[774,68,84,46],smf:[881,68,84,46],upf:[881,163,84,46],server:[1041,163,51,49]},
  gaps:[],
  routes:{rf:'M83 115H204',siteC:'M251 106H345',crossC:'M398 106H566',coreC:'M619 106H667Q685 106 692 87T717 68H736',
    session:'M812 68H843',n4:'M881 87V144',
    siteU:'M251 123H345',crossU:'M398 123H566',coreU:'M619 123H666Q685 123 692 143T717 163H843',n6:'M919 163H1013'}
 };
 const compact={
  nodes:{ue:[81,29,28,40],gnb:[262,29,39,42],site:[262,93,46,32],core:[81,93,46,32],
    amf:[109,195,55,31],smf:[174,195,55,31],upf:[174,241,55,31],server:[296,241,40,39]},
  gaps:[[140,14,63,23],[39,181,30,77],[224,227,30,27]],
  routes:{rf:'M102 29H119Q128 29 134 38Q137 43 147 43H196Q206 43 209 38Q215 29 224 29H239',siteC:'M284 25H320Q338 25 338 43V79Q338 97 320 97H288',
    crossC:'M237 90H228Q217 90 217 84Q217 77 208 77H135Q126 77 126 84Q126 90 115 90H106',
    coreC:'M56 98H37Q23 98 23 112V181Q23 195 37 195H84',session:'M134 195H149',n4:'M174 208V228',
    siteU:'M284 33H317Q330 33 330 46V76Q330 89 317 89H288',
    crossU:'M237 90H228Q217 90 217 84Q217 77 208 77H135Q126 77 126 84Q126 90 115 90H106',
    coreU:'M56 90H33Q15 90 15 108V225Q15 241 31 241H149',n6:'M199 241H274'}
 };
 const ends={rf:['ue','gnb'],siteC:['gnb','site'],crossC:['site','core'],coreC:['core','amf'],session:['amf','smf'],n4:['smf','upf'],siteU:['gnb','site'],crossU:['site','core'],coreU:['core','upf'],n6:['upf','server']};

 wide.routes.p0='M398 106H566'; wide.routes.p1='M394 132C427 132 421 163 447 163H517C543 163 537 132 570 132';
 compact.routes.p0=compact.routes.crossC;
 compact.routes.p1='M237 96H228Q217 96 217 102Q217 109 208 109H135Q126 109 126 102Q126 96 115 96H106';
 ends.p0=ends.p1=['site','core'];
 const routes={n2:['siteC','crossC','coreC'],radio:['rf'],radioUp:['rf'],nas:['rf','siteC','crossC','coreC'],sbi:['session'],n4:['n4'],n3:['siteU','crossU','coreU'],n6:['n6'],hello:['p0','p1']};
 function makeEvent([name,proto,pair,code,why,extra],chapter,index){
  const back=code.startsWith('-'),key=back?code.slice(1):code;
  const local=key.startsWith('@'),ospf=key==='hello',data=['n3','n6','radioUp'].includes(key);
  const kind=local?'local':ospf?'ospf':data?'user':'control';
  const route=local?[]:(back?[...routes[key]].reverse():routes[key]);
  const targets=local?(code==='@all'?Object.keys(wide.nodes):code.slice(1).split(' ')):[];
  const duration=Math.max(3400,Math.min(5000,why.length*27+600));
  return {name,proto,pair,why,extra,chapter,index,back,route,kind,targets,duration};
 }
 const events=[];
 for(const [chapter,c] of chapters.entries()){
  c.first=events.length;
  c.events.forEach(row=>events.push(makeEvent(row,chapter,events.length)));
 }

 const clamp=v=>Math.min(1,Math.max(0,v));
 function svgNode(parent,tag,attrs={}){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,val] of Object.entries(attrs))el.setAttribute(key,val);
  parent.append(el);return el;
 }
 function makeDrawing(svg,plan,tiny){
  const maskId=tiny?'m-compact':'m-wide';
  const mask=svgNode(svg.querySelector('defs'),'mask',{id:maskId,maskUnits:'userSpaceOnUse',x:0,y:0,width:1120,height:300});
  svgNode(mask,'rect',{width:1120,height:300,fill:'#fff'});
  for(const [x,y,width,height] of plan.gaps)svgNode(mask,'rect',{x,y,width,height,fill:'#000'});
  const backup=svg.querySelector('path[d^="M394 132"]');if(backup)backup.classList.add('flow-backup');
  const overlay=svgNode(svg,'g',{'aria-hidden':'true',class:'flow-overlay flow-ink','pointer-events':'none'});
  const routes=svgNode(overlay,'g',{mask:'url(#'+maskId+')','stroke-linecap':'round',fill:'none'});
  const lamps={};
  for(const [name,[x,y,w,h]] of Object.entries(plan.nodes)){
   const g=svgNode(overlay,'g',{opacity:0});
   const shape={x:x-w/2,y:y-h/2,width:w,height:h,rx:tiny?6:10,stroke:'currentColor'};
   svgNode(g,'rect',{...shape,fill:'currentColor','fill-opacity':.095,'stroke-width':5,'stroke-opacity':.12});
   svgNode(g,'rect',{...shape,'stroke-width':tiny?1.15:1.5});
   lamps[name]=g;
  }
  const links={};
  for(const [name,d] of Object.entries(plan.routes)){
   const under=svgNode(routes,'path',{d,stroke:'currentColor','stroke-width':tiny?3:4,opacity:0});
   links[name]={under,len:under.getTotalLength(),d};
  }
  const flash=svgNode(routes,'g',{opacity:0});
  const tail=[[11,.08],[6,.25],[2.4,.94]].map(([width,opacity])=>svgNode(flash,'path',{stroke:'currentColor','stroke-width':width*(tiny?.72:1),opacity}));
  const bead=svgNode(flash,'g');
  svgNode(bead,'circle',{r:10.5,fill:'currentColor',opacity:'.18'});
  const diamond=svgNode(bead,'path',{d:'M-5 0L0 -5L5 0L0 5Z',fill:'#fff',stroke:'currentColor','stroke-width':2});
  const packet=svgNode(bead,'g');
  const outer=svgNode(packet,'rect',{x:-10,y:-6.1,width:20,height:12.2,rx:3,fill:'#102c3d',stroke:'currentColor','stroke-width':1.5});
  svgNode(packet,'rect',{x:-6,y:-3,width:12,height:6,rx:1.5,fill:'#efffff',stroke:'currentColor'});
  const sign=svgNode(bead,'path',{d:'M8 -4L12 0L8 4',stroke:'#efffff','stroke-width':1.9,'stroke-linejoin':'round'});

  // Draw the two OSPF adjacencies in parallel. The other exchanges move once,
  // in their named direction, with the receiving endpoint staying highlighted.
  const other=flash.cloneNode(true);routes.append(other);
  const altTail=[...other.children].slice(0,3),altBead=other.lastElementChild;
  altBead.children[2].setAttribute('display','none');
  function travel(name,back,position,isData,marker,lines){
   const {len,d,under}=links[name],travelled=position*len;
   const bead=marker,tail=lines;
   if(lines[0].getAttribute('d')!==d)for(const line of lines)line.setAttribute('d',d);
   const along=back?len-travelled:travelled;
   const pos=under.getPointAtLength(along);
   const base=under.getPointAtLength(Math.max(0,along-.7));
   const ahead=under.getPointAtLength(Math.min(len,along+.7));
   const angle=Math.atan2(ahead.y-base.y,ahead.x-base.x)*180/Math.PI+(back?180:0);
   for(const [i,line] of tail.entries()){
    const span=Math.min(travelled,(tiny?41:71)-i*(tiny?5:8));
    line.setAttribute('stroke-dasharray',span+' '+(len+2));
    line.setAttribute('stroke-dashoffset',-(back?along:along-span));
   }
   const tunnel=isData&&['siteU','crossU','coreU'].includes(name);

   if(marker!==altBead){
   diamond.setAttribute('display',isData?'none':'inline');
   packet.setAttribute('display',isData?'inline':'none');
   outer.setAttribute('display',tunnel?'inline':'none');
   sign.setAttribute('transform','translate('+(tunnel?5:isData?1:0)+' 0)');

   }
   bead.setAttribute('transform','translate('+pos.x+' '+pos.y+') rotate('+angle+') scale('+(tiny?.70:1)+')');
   bead.setAttribute('opacity',Math.min(1,.18+position*7,.18+(1-position)*7));

  }
  return function draw(event,fraction,quiet){
   const {kind,targets,back,route}=event;
   flash.setAttribute('opacity',0);other.setAttribute('opacity',0);
   const halo={},glow={};
   const u=clamp((fraction-.14)/.63);
   if(kind==='local'){
    targets.forEach((id,i)=>{
     const offset=i/targets.length;
     const ramp=clamp((fraction-offset*.48)*5);
     halo[id]=(quiet || fraction===0) ? .84 : .17+.70*ramp+.12*Math.sin(Math.PI*ramp);
    });
   }else if(kind==='ospf'){
    halo.site=halo.core=.8;
    glow.p0=glow.p1=.48;
    if(!quiet&&u>0&&u<1){
     const backwards=u>=.5;
     const pos=backwards?u*2-1:u*2;
     flash.setAttribute('opacity',1);other.setAttribute('opacity',1);
     travel('p0',backwards,pos,false,bead,tail);
     travel('p1',backwards,pos,false,altBead,altTail);
    }
   }else{
    const ids=[ends[route[0]][+back],...route.map(name=>ends[name][+!back])];
    const weights=route.map(id=>Math.pow(links[id].len,.7));
    const total=weights.reduce((a,b)=>a+b,0);
    const progress=total*u;
    let x=0;
    for(let i=0;i<route.length;i++){
     const name=route[i],v=(progress-x)/weights[i],mid=clamp(v);
     glow[name]=quiet?.52:(.14+.30*mid);
     if(quiet){halo[ids[i]]=.64;halo[ids[i+1]]=.83}
     else{
      const h=clamp(1-Math.abs(v)/.56);
      halo[ids[i]]=Math.max(halo[ids[i]]||0,h);
      if(v>=0&&v<1&&u>0&&u<1){
       flash.setAttribute('opacity',1);
       travel(name,back,mid,kind==='user',bead,tail);
      }
     }
     x+=weights[i];
    }
    if(!quiet)halo[ids.at(-1)]=clamp((u-.76)/.24);
   }
   for(const [name,g] of Object.entries(lamps))g.setAttribute('opacity',halo[name]||0);
   for(const [name,l] of Object.entries(links))l.under.setAttribute('opacity',glow[name]||0);
  };
 }
 const drawWide=makeDrawing($('.wide-net'),wide,false),drawSmall=makeDrawing($('.small-net'),compact,true);

 let cursor=-1,ms=0,started=0,frame=0,speedIndex=1,state='idle',previous='all';
 const track=$('.dv-seek'),elapsed=$('.dv-elapsed'),restart=$('.dv-start');
 const key='portfolio.5g-sa.walkthrough.v1';
 const speeds=[.5,1,1.5,2],last=events.length-1;
 const chapterButtons=[],entries=[];
 const starts=[];
 let total=0;
 for(const event of events){starts.push(total);total+=event.duration}
 const clock=value=>Math.floor(value/60000)+':'+String(Math.floor(value/1000)%60).padStart(2,'0');
 track.max=String(total);$('.dv-total').textContent=clock(total);

 // Only the playback position and chosen speed are saved, on this browser.
 function storeProgress(){
  try{
   if(ms===total || (!ms&&speedIndex===1))localStorage.removeItem(key);
   else localStorage.setItem(key,JSON.stringify({ms,speedIndex,total}));
  }catch{ /* Playback is still available with storage disabled. */ }
 }
 function restoreProgress(){
  try{
   const saved=JSON.parse(localStorage.getItem(key));
   if(saved?.total===total && Number.isInteger(saved.ms)&&saved.ms>=0&&saved.ms<total){
    ms=saved.ms;
    if(Number.isInteger(saved.speedIndex)&&speeds[saved.speedIndex])speedIndex=saved.speedIndex;
   }
  }catch{ /* A new session starts at the beginning. */ }
 }
 function button(parent,css,caption){
  const b=document.createElement('button');b.type='button';b.className=css;b.textContent=caption;parent.append(b);return b;
 }
 function toggle(b,box,open){
  box.hidden=!open;b.setAttribute('aria-expanded',String(open));
 }
 for(const [i,c] of chapters.entries()){
  const b=button($('.dv-chapters'),'dv-chapter',c.title);
  b.addEventListener('click',()=>seek(c.first,state==='playing'));
  chapterButtons.push(b);
  const group=document.createElement('div');$('.dv-menu').append(group);
  const h=document.createElement('h4');h.textContent=c.title;group.append(h);
  for(let j=c.first;j<c.first+c.events.length;j++){
   const e=events[j],btn=button(group,'dv-row','');
   const num=document.createElement('span'),title=document.createElement('b'),proto=document.createElement('span'),pair=document.createElement('span');
   num.textContent=j+1;title.textContent=e.name;proto.textContent=e.proto;pair.textContent=e.pair;
   btn.append(num,title,proto,pair);
   btn.addEventListener('click',()=>{
    toggle(list,directory,false);seek(j,false);play.focus({preventScroll:true});
    if(panel.closest('dialog[open]'))panel.closest('dialog').scrollTop=0;
    else panel.scrollIntoView({block:'nearest',behavior:'instant'});
   });
   entries.push(btn);
  }
 }
 function mode(nextState){
  state=nextState;panel.dataset.motion=state;
  const word=state==='playing'?'Pause':state==='ended'?'Replay':(state==='paused'||state==='idle')&&ms>0&&ms<total?'Resume':'Play';
  play.querySelector('span').textContent=word;
  play.setAttribute('aria-label',word+' walkthrough');play.title=word+' walkthrough';
  prev.disabled=ms===0;next.disabled=ms>=starts[last];
  restart.disabled=ms===0&&state!=='playing';
  close.disabled=detail.disabled=cursor===-1;
 }
 function layer(name){
  panel.dataset.layer=name;
  paths.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===name)));
  notes.forEach(n=>n.hidden=n.dataset.note!==name);
 }
 function present(i){
  const e=events[i];
  if(cursor===-1){
   previous=panel.dataset.layer;layer('all');$('.dv-event').hidden=false;
  }else entries[cursor].removeAttribute('aria-current');
  cursor=i;panel.dataset.flowPlane=e.kind;
  $('.dv-proto span').textContent=e.proto;
  $('.dv-id h3').textContent=e.name;
  $('.dv-read strong').textContent=e.pair;
  $('.dv-read p').textContent=e.why;
  $('#dv-info p').textContent=e.extra;
  $('.dv-count').textContent=(i+1)+' / '+events.length;
  $('.dv-sr').textContent=e.name+'. '+e.proto+'. '+e.pair+'. '+e.why;
  entries[i].setAttribute('aria-current','step');
  chapterButtons.forEach((b,n)=>{
   b.setAttribute('aria-pressed',String(e.chapter===n));
  });
  revealChapter();
 }
 function revealChapter(){
  if(cursor<0)return;
  const b=chapterButtons[events[cursor].chapter],row=b.parentNode;
  if(b.offsetLeft<row.scrollLeft+3||b.offsetLeft+b.offsetWidth>row.scrollLeft+row.clientWidth-3){
   row.scrollLeft=b.offsetLeft-(row.clientWidth-b.offsetWidth)/2;
  }

 }

 function eventAt(value){
  return starts.findLastIndex(at=>at<=value);
 }
 function render(value){
  ms=Math.max(0,Math.min(total,Math.round(value)));
  const i=eventAt(ms);
  if(i!==cursor)present(i);
  const e=events[i],part=(ms-starts[i])/e.duration;
  (small.matches?drawSmall:drawWide)(e,part,reduce.matches);
  track.value=String(ms);
  track.style.setProperty('--progress',(ms/total*100).toFixed(4)+'%');
  const stamp=clock(ms);
  if(elapsed.textContent!==stamp)elapsed.textContent=stamp;
  const spoken=stamp+' of '+clock(total)+', '+e.name;
  if(track.getAttribute('aria-valuetext')!==spoken)track.setAttribute('aria-valuetext',spoken);
  prev.disabled=ms===0;next.disabled=i===last;
  restart.disabled=!ms&&state!=='playing';
 }
 function tick(now){
  if(state!=='playing')return;
  render((now-started)*speeds[speedIndex]);
  if(ms===total){mode('ended');storeProgress();return}
  frame=requestAnimationFrame(tick);
 }
 function run(){
  cancelAnimationFrame(frame);
  toggle(list,directory,false);
  if(ms===total)ms=0;
  render(ms);mode('playing');
  started=performance.now()-ms/speeds[speedIndex];
  frame=requestAnimationFrame(tick);
 }
 function pause(){
  if(state==='playing'){
   cancelAnimationFrame(frame);mode('paused');storeProgress();
  }
 }
 function moveTo(value,autoplay=false){
  cancelAnimationFrame(frame);toggle(list,directory,false);render(value);
  mode(ms===total?'ended':ms?'paused':'ready');
  storeProgress();
  if(autoplay&&ms<total)run();
 }
 function seek(i,autoplay=false){
  if(i>=0&&i<=last)moveTo(starts[i],autoplay);
 }
 function step(delta){
  const i=eventAt(ms);
  if(delta<0&&i===0&&ms>0)moveTo(0);
  else seek(i+delta);
 }
 // Path filters return to the static diagram without discarding the playhead.
 function quit(name=previous){
  pause();
  if(cursor>=0)entries[cursor].removeAttribute('aria-current');
  cursor=-1;
  toggle(list,directory,false);toggle(detail,infoBox,false);
  layer(name);delete panel.dataset.flowPlane;
  $('.net-notes').hidden=false;$('.dv-event').hidden=true;
  $('.dv-count').textContent='';$('.dv-sr').textContent='';
  chapterButtons.forEach(b=>b.setAttribute('aria-pressed','false'));
  mode('idle');
 }
 const togglePlayback=()=>state==='playing'?pause():run();
 play.addEventListener('click',togglePlayback);
 prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
 restart.addEventListener('click',()=>{
  moveTo(0,state==='playing');play.focus({preventScroll:true});
 });
 track.addEventListener('pointerdown',pause);
 track.addEventListener('input',()=>moveTo(track.valueAsNumber));

 close.addEventListener('click',()=>{quit();play.focus({preventScroll:true})});
 paths.forEach(b=>b.addEventListener('click',()=>quit(b.dataset.mode)));
 detail.addEventListener('click',()=>{
  pause();toggle(list,directory,false);toggle(detail,infoBox,infoBox.hidden);
 });
 list.addEventListener('click',()=>{
  pause();toggle(detail,infoBox,false);toggle(list,directory,directory.hidden);
  if(!directory.hidden){
   const row=entries[Math.max(0,cursor)],menu=$('.dv-menu');
   menu.scrollTop=row.offsetTop-52;
   if(panel.closest('dialog[open]'))directory.scrollIntoView({block:'nearest'});
   else if(directory.getBoundingClientRect().bottom>innerHeight)directory.scrollIntoView({block:'end'});
  }
 });

 function speedLabel(){
  speed.textContent=speeds[speedIndex]+'×';
  speed.setAttribute('aria-label','Playback speed '+speeds[speedIndex]+' times. Change speed.');
 }
 speed.addEventListener('click',()=>{
  speedIndex=(speedIndex+1)%speeds.length;speedLabel();
  if(state==='playing')started=performance.now()-ms/speeds[speedIndex];
  storeProgress();
 });
 $('.dv').addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'||(e.target===track&&['ArrowUp','ArrowDown'].includes(e.key))){
   e.preventDefault();
   const delta=e.key==='ArrowRight'||e.key==='ArrowUp'?1:-1;
   if(e.target===track)moveTo(ms+delta*1000);
   else step(delta);
  }else if(e.key==='Home'||e.key==='End'){
   e.preventDefault();moveTo(e.key==='Home'?0:total);
  }else if(e.key.toLowerCase()==='k'||(e.key===' '&&e.target===track)){
   e.preventDefault();if(!e.repeat)togglePlayback();
  }else if(e.key==='Escape'&&(!directory.hidden||!infoBox.hidden)){
   e.preventDefault();toggle(list,directory,false);toggle(detail,infoBox,false);
   play.focus({preventScroll:true});
  }
 });
 const redraw=()=>{if(cursor>=0)render(ms)};
 new ResizeObserver(revealChapter).observe($('.dv-chapters'));
 small.addEventListener('change',redraw);reduce.addEventListener('change',redraw);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 window.addEventListener('pagehide',pause);
 new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting&&!panel.closest('dialog[open]'))pause();
 }).observe(panel);
 restoreProgress();speedLabel();render(ms);mode(ms?'paused':'ready');
})();
