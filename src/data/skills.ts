import { capabilities } from './resume-profile';

// The full text in capabilities is shared with the printable resume.
const mark = (name:string, file:string, style = '') => ({
  name,
  src:'images/'+(file.includes('/') ? file : 'project-tools/'+file),
  style,
});
export const domains = [
  {
    motif:'radio',
    fields:[
      {title:'5G radio and core', technologies:[
        mark('OpenAirInterface','openairinterface.png','oai'),
        mark('Open5GS','open5gs.png'),mark('UERANSIM','ueransim.png','ueransim')
      ], notes:[
        '5G NR, LTE, RAN, OAI RFsim, AMF, SMF, UPF, PDU sessions, DNNs, QoS, network slicing'
      ]},
      {title:'Networking and protocols',technologies:[
        mark('Linux','linux.svg'),mark('FRRouting','frrouting.svg'),mark('MQTT','skills/mqtt.svg','mqtt'),
        mark('Wireshark','tshark.svg','wireshark')
      ],notes:[
        'Network namespaces, TUN interfaces, IP routing, OSPF, NAT, iptables, nftables',
        'NAS-5GS, NGAP, PFCP, GTP-U, SCTP, TCP/IP, UDP, ICMP'
      ]}
    ]
  },
  {
    motif:'layers',
    fields:[
      {title:'Programming and automation',technologies:[
        mark('Python','drivetwin/marks/python.svg'),mark('C++','cpp.svg'),mark('Bash','bash.svg','bash'),mark('MATLAB','matlab.svg'),mark('Git','skills/git.svg','git')
      ],notes:['Linux socket programming, test automation, telemetry analysis']},
      {title:'Cloud and observability',technologies:[
        mark('Kubernetes','kubernetes.svg'),mark('Helm','helm.svg','helm'),mark('Docker','skills/docker.svg','docker'),
        mark('Prometheus','prometheus.svg'),mark('Grafana','grafana.svg'),mark('Loki','loki.png','loki')
      ],notes:['Docker Compose, service monitoring, log analysis, recovery testing']}
    ]
  },
  {
    motif:'board',
    fields:[
      {title:'Simulation and validation',technologies:[
        mark('ns-3','ns-3.png','ns3'),mark('5G-LENA','5g-lena.png','lena'),mark('OMNeT++','skills/omnetpp.png','omnet'),mark('SUMO','drivetwin/marks/sumo-white.svg','sumo')
      ],notes:['Performance testing, fault diagnosis, system-level validation','Packet analysis with TShark and tcpdump, throughput testing with iperf3']},
      {title:'RF, embedded systems and industrial IoT',technologies:[
        mark('ESP32','skills/espressif.svg','esp'),mark('Raspberry Pi','raspberry-pi.png'),mark('BLE','skills/bluetooth.svg','bluetooth'),mark('Siemens PLCs','skills/siemens.svg','siemens')
      ],notes:[
        'USRP, software-defined radio (SDR), Wi-Fi, C-V2X, I²C, RFID, TIA Portal',
        'Spectrum and network analyzers, signal generators, oscilloscopes'
      ]}
    ]
  }
];
export const printSkills = capabilities;
