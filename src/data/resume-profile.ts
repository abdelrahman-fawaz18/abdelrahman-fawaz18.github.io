import { professionalSummary } from './background';

const split = professionalSummary.indexOf(' Work spans');
export const intro = split > 0 ? [professionalSummary.slice(0,split),professionalSummary.slice(split+1)] : [professionalSummary];

export const degrees = [
  {
    label: 'M.A.Sc.', degree: 'Master of Applied Science', discipline: 'Industrial Engineering',
    institution: 'Polytechnique Montréal', city: 'Montreal, Canada', dates: 'Jan 2024 – Sep 2026',
    image: 'polytechnique', height: 960, alt: 'The illuminated Lassonde pavilions at Polytechnique Montréal.',
    work: 'Master’s thesis', project: 'ev-connectivity-qos',
    topic: 'A Framework for Remote Electric Vehicle Maintenance Communication Using Requirement Mapping and QoS-Aware RAN Prioritization',
  },
  {
    label: 'B.Sc.', degree: 'Bachelor of Science', discipline: 'Electronics and Communications Engineering',
    institution: 'Egypt-Japan University of Science and Technology', city: 'Alexandria, Egypt', dates: '2017 – 2022',
    image: 'ejust', height: 837, alt: 'The central lawn and palm-lined walks at E-JUST in Alexandria.',
    work: 'Graduation project', project: 'wearable-health-monitoring',
    topic: 'A smart wearable for remote health monitoring, fall detection, and sleep tracking',
  },
];

export const distinctions = [
  { icon:'scroll', type:'Polytechnique Montréal', title:'Best master’s thesis nomination',
    body:'My thesis on 5G communications for remote EV maintenance was nominated for the MAGI department’s best master’s thesis award.',
    date:'', url:'', link:'' },
  { icon:'laurel', type:'E-JUST', title:'Top of the graduating class',
    body:'B.Sc. in Electronics and Communications Engineering at the Egypt-Japan University of Science and Technology.',
    date:'2022', url:'', link:'' },
  { icon:'cap', type:'Graduate funding', title:'NSERC CREATE / FONCER',
    body:'Received graduate funding through an industry-linked training program in manufacturing systems and digital transformation at Polytechnique Montréal.',
    date:'2024 – 2026', url:'https://sdginnovnetwk.com/en/foncer-1/', link:'Training program' },
  { icon:'collab', type:'Project funding', title:'InnovÉÉ and NSERC Alliance',
    body:'The two grants supported research on remote EV maintenance with Solutions Serafin (PSO-2210 and ALLRP 580238-2022).',
    date:'', url:'https://innovee.quebec/projet/maintenance-4-0-predictive-et-intelligente-pour-autobus-electriques-lourds/', link:'Research project' },
];

export const capabilities = [
  { label:'5G and mobile networks', icon:'tower', group:0, text:'5G NR, LTE, RAN, OpenAirInterface (OAI), RFsim, Open5GS, UERANSIM, AMF, SMF, UPF, PDU sessions, DNNs, QoS, network slicing' },
  { label:'Protocols', icon:'protocol', group:0, text:'NAS-5GS, NGAP, PFCP, GTP-U, SCTP, TCP/IP, UDP, ICMP, MQTT' },
  { label:'Linux networking', icon:'route', group:0, text:'Network namespaces, TUN interfaces, IP routing, FRRouting, OSPF, NAT, iptables, nftables' },
  { label:'Programming and automation', icon:'code', group:1, text:'Python, C++, Linux socket programming, Bash, MATLAB, Git' },
  { label:'Cloud platforms and observability', icon:'cloud', group:1, text:'Kubernetes, Helm, Docker, Docker Compose, Prometheus, Grafana, Loki' },
  { label:'Packet analysis', icon:'trace', group:1, text:'Wireshark, TShark, tcpdump, iperf3' },
  { label:'Simulation and validation', icon:'graph', group:2, text:'ns-3, 5G-LENA, OMNeT++, SUMO, performance testing, fault diagnosis, system-level validation' },
  { label:'RF and wireless', icon:'signal', group:2, text:'USRP, software-defined radio (SDR), spectrum and network analyzers, signal generators, oscilloscopes, Wi-Fi, BLE, C-V2X' },
  { label:'Embedded systems and industrial IoT', icon:'chip', group:2, text:'ESP32, Raspberry Pi, I²C, RFID, Siemens PLCs, TIA Portal' },
];

export const leadership = [
  {
    icon:'students', organization:'E-JUST Student Union', position:'President',
    dates:'Nov 2019 – Dec 2021',
    points:[
      {label:'Student Ambassador Program', text:'We created a program that paired every freshman with a returning student volunteer at the start of their first semester. Ambassadors answered questions and helped new students settle into college life.'},
      {label:'Student representation', text:'I developed the union’s strategic plan and raised concerns about exams, attendance, and lab access with university leadership when classes moved online.'},
      {label:'Student clubs', text:'We helped students establish new clubs and organize activities across campus.'},
    ],
  },
  {
    icon:'compass', organization:'E-JUST Operations Team', position:'Founder and Chairman',
    dates:'2018 – 2022',
    points:[
      {label:'Volunteer training', text:'We recruited and trained student volunteers to organize university visits, open days, and conferences.'},
      {label:'Campus inauguration', text:'Our team helped organize the 2020 campus opening, attended by Egypt’s president, the prime minister, and foreign dignitaries.'},
      {label:'First-year orientation', text:'We prepared campus maps and a student handbook with practical information about the area, from nearby pharmacies to places to eat.'},
    ],
  },
];
