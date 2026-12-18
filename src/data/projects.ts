export const projects = [
  {
    slug: '5g-standalone-deployment', number: '13', title: 'End-to-end 5G Standalone deployment', shortTitle: '5G Standalone deployment',
    discipline: 'communications', category: 'Network integration', protocols: 'OSPF · GTP-U · PFCP', tools: 'OAI RFsim · FRRouting · Open5GS',
    description: 'A 5G deployment spanning radio access, IP transport, and the core network. Custom tools verify registration, session setup, and packet delivery.',
    cover: '5g-standalone',
    coverImage: {
      src: 'images/covers/5g-standalone-deployment.webp',
      alt: 'OpenAirInterface UE and gNB linked by RFsim. Two FRRouting routers carry N2 signaling to the AMF and N3 traffic to the UPF in the Open5GS core. The SMF controls the UPF over N4. N6 connects the UPF to a private UDP server.',
      width: 1600, height: 1000,
    },
    featured: true, repository: 'https://github.com/abdelrahman-fawaz18/5g-standalone-deployment', readmeOnly: true,
  },
  {
    slug: '5g-sa-validation', number: '01', title: '5G core, from setup to fault diagnosis', shortTitle: '5G SA protocol validation',
    discipline: 'communications', category: 'Protocol validation', tools: 'Open5GS · UERANSIM · Linux · Python',
    description: 'Following the service path from registration to user traffic—and finding where it breaks.',
    cover: 'core',
    coverImage: {
      src: 'images/covers/5g-core-frosted-glass.webp',
      alt: '5G standalone lab architecture showing control signaling, user traffic, the failed N6 return path, and validation evidence.',
      width: 1600, height: 1000,
    },
    featured: false, repository: 'https://github.com/abdelrahman-fawaz18/5g-sa-core-protocol-lab',
  },
  {
    slug: 'cloud-native-5g', number: '02', title: 'Cloud-native 5G core platform', shortTitle: 'Cloud-native 5G core platform',
    discipline: 'communications', category: 'Cloud platforms', tools: 'Kubernetes · Helm · Observability',
    description: 'Deploying a multi-UE 5G core platform with isolated data networks, service monitoring, and recovery tests.',
    cover: 'cloud',
    coverImage: {
      src: 'images/covers/cloud-platform-overview-tools.webp',
      alt: 'Cloud-native 5G architecture with simulated devices, an Open5GS core, and isolated networks. Logos show Kubernetes, Docker, Open5GS, Helm, Grafana, and Prometheus.',
      width: 1672, height: 941,
    },
    featured: true, repository: 'https://github.com/abdelrahman-fawaz18/cloud-native-5g-core-platform',
  },
  {
    slug: 'ev-connectivity-qos', number: '03', title: '5G QoS-aware network slicing for connected vehicles', shortTitle: '5G network slicing for connected vehicles',
    discipline: 'communications', category: 'Master’s thesis', tools: 'ns-3 · 5G-LENA · C++ · Python',
    description: 'Testing how 5G QoS-aware network slicing protects urgent vehicle maintenance messages during congestion.',
    cover: 'ev',
    coverImage: {
      src: 'images/covers/ev-qos-framework-tools.webp',
      alt: 'EV maintenance framework highlighting the simulated 5G uplink for routine diagnostics, urgent alerts, and critical faults. Logos identify ns-3, 5G-LENA, C++, and Python.',
      width: 1672, height: 941,
    },
    featured: true, repository: 'https://github.com/abdelrahman-fawaz18/ev-maintenance-5g-qos',
  },
  {
    slug: 'wearable-health-monitoring', number: '04', title: 'Smart wearable health monitoring device', shortTitle: 'Smart wearable health monitoring',
    discipline: 'embedded', category: 'Wearable sensing', tools: 'Raspberry Pi · Sensors · Python · Node-RED',
    description: 'Bringing sensor acquisition, remote monitoring, fall detection, and sleep classification into a wearable research system.',
    cover: 'wearable',
    coverImage: {
      src: 'images/covers/wearable-health-cover-tools.webp',
      alt: 'Green wearable concept with panels for vitals, motion, fall detection, and sleep stages. A frosted strip shows the Raspberry Pi, Python, Node-RED, MATLAB, and MQTT logos.',
      width: 1585, height: 992,
    },
    featured: true, repository: 'https://github.com/abdelrahman-fawaz18/iot-smart-wearable-health-monitor',
  },
  {
    slug: 'drivetwin', number: '12', title: 'DriveTwin', shortTitle: 'DriveTwin',
    discipline: 'industrial', category: 'EV digital twin', tools: 'Python · React · SUMO · MQTT',
    description: 'Connecting live vehicle telemetry, battery state-of-charge forecasts, and automated charging decisions in a digital twin platform.',
    cover: 'drivetwin',
    coverImage: {
      src: 'images/covers/drivetwin-technology.webp',
      alt: 'DriveTwin dashboard showing the bus route, battery readings, forecast, and charge history. The Technology panel lists Python, React, FastAPI, PostgreSQL, MQTT, Docker, SUMO, and OpenStreetMap.',
      width: 1600, height: 1080,
    },
    featured: true, repository: 'https://github.com/abdelrahman-fawaz18/DriveTwin',
  },
  {
    slug: 'nr-scheduler-validation', number: '05', title: '5G NR scheduler validation', shortTitle: '5G NR scheduler validation',
    discipline: 'communications', category: 'Research simulation', tools: 'Python · 3GPP-informed models · QoS',
    description: 'Comparing scheduling policies through controlled, reproducible downlink experiments.',
    cover: 'scheduler',
    coverImage: {
      src: 'images/covers/nr-scheduler-urban.webp',
      alt: 'Illustrated urban 5G scene with three base stations, broadband, command and control, and detection telemetry devices, and panels for channel state, scheduling, and resource allocation.',
      width: 1600, height: 1000,
    },
    featured: false, repository: 'https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator',
  },
  {
    slug: 'cv2x-montreal', number: '06', title: 'C-V2X across Montreal road layouts', shortTitle: 'C-V2X in Montreal',
    discipline: 'communications', category: 'Communication systems', tools: 'OMNeT++ · Veins · SUMO · Python',
    description: 'Studying how road layout, vehicle count, and fading affect direct vehicle-to-vehicle message reception.',
    cover: 'cv2x',
    coverImage: {
      src: 'images/covers/cv2x-montreal-tools.webp',
      alt: 'Montréal’s downtown grid and a lower-density corridor showing direct links between vehicles. Logos identify OMNeT++, SUMO, Veins, Python, and OpenStreetMap.',
      width: 1600, height: 1000,
      credit: { label: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
    },
    featured: false, repository: 'https://github.com/abdelrahman-fawaz18/cv2x-mode4-montreal',
  },
  {
    slug: 'ble-indoor-localization', number: '07', title: 'BLE indoor localization', shortTitle: 'BLE indoor localization',
    discipline: 'embedded', category: 'Embedded systems', tools: 'ESP32 · BLE · Trilateration',
    description: 'A real-time indoor localization system for tracking medical equipment using ESP32 and Bluetooth Low Energy.',
    cover: 'ble',
    coverImage: {
      src: 'images/covers/ble-hospital-localization.webp',
      alt: 'Illustrated hospital ward with a doctor wearing a BLE badge and a tagged patient monitor linked to three labeled ESP32 anchors.',
      width: 1586, height: 992,
    },
    featured: false, repository: null,
  },
  {
    slug: 'microstrip-patch-antenna', number: '08', title: 'Antenna design, fabrication & testing', shortTitle: 'Microstrip patch antenna',
    discipline: 'embedded', category: 'Electronics', tools: 'CST Studio · Fabrication · Network analyzer',
    description: 'Taking a microstrip patch antenna from simulation to fabrication, then comparing the measured RF response.',
    cover: 'antenna',
    coverImage: {
      src: 'images/covers/microstrip-patch-antenna.webp',
      alt: 'Exploded microstrip antenna diagram labeling the copper patch, feed line, dielectric substrate, and ground plane, with a spectrum analyzer illustration and CST Studio Suite icon alongside.',
      width: 1586, height: 992,
    },
    featured: false, repository: null,
  },
  {
    slug: 'industrial-lab-integration', number: '09', title: 'ICPS lab integration & EV testbed telemetry', shortTitle: 'ICPS lab integration',
    discipline: 'industrial', category: 'Industrial integration', tools: 'Siemens PLC · TIA Portal · MQTT · Sensors',
    description: 'Validating industrial device interfaces at the ICPS Lab and connecting Serafin’s EV motor testbed to the lab over MQTT.',
    cover: 'icps',
    coverImage: {
      src: 'images/covers/icps-lab-logo.webp',
      alt: 'Intelligent Cyber-Physical Systems Lab logo, Polytechnique Montréal.',
      width: 1440, height: 630,
    },
    featured: false, repository: null,
  },
  {
    slug: 'production-line-simulation', number: '10', title: 'Electronics production-line simulation', shortTitle: 'Production-line simulation',
    discipline: 'industrial', category: 'Systems simulation', tools: 'AnyLogic · OptQuest · Excel',
    description: 'Modeling an eight-station production line and exploring how buffers, pallets, and batch sizes change its performance.',
    cover: 'production-line',
    coverImage: {
      src: 'images/covers/electronics-production-line.webp',
      alt: 'Illustrated electronics production line with three feeder conveyors merging at a batch-release gate, an eight-station loop, and a finished-parts exit. AnyLogic and Python logos appear below the line.',
      width: 1585, height: 992,
    },
    featured: false, repository: null,
  },
  {
    slug: 'equipment-failure-prediction', number: '11', title: 'Equipment failure prediction', shortTitle: 'Equipment failure prediction',
    discipline: 'industrial', category: 'Applied study', tools: 'Machine learning · Feature engineering · SMOTE',
    description: 'Comparing classification approaches for five industrial equipment-failure modes.',
    cover: 'equipment-failure',
    coverImage: {
      src: 'images/covers/equipment-failure-prediction.webp',
      alt: 'Milling machine illustration with yellow callouts for spindle speed, torque, tool wear, and temperature. A separate panel lists five failure modes.',
      width: 1586, height: 992,
    },
    featured: false, repository: null,
  },
];

export const caseStudies = projects.filter(project => !project.readmeOnly);
const highlightOrder = ['drivetwin', '5g-standalone-deployment', 'cloud-native-5g', 'ev-connectivity-qos', 'wearable-health-monitoring'];
export const featuredProjects = projects.filter(project => project.featured).sort((a, b) => highlightOrder.indexOf(a.slug) - highlightOrder.indexOf(b.slug));
const profileOrder = ['ev-connectivity-qos', 'cloud-native-5g', 'wearable-health-monitoring', 'nr-scheduler-validation', 'cv2x-montreal'];
export const profileProjects = projects.filter(project => profileOrder.includes(project.slug)).sort((a, b) => profileOrder.indexOf(a.slug) - profileOrder.indexOf(b.slug));

export const roles = [
  { organization: 'Solutions Serafin', title: 'Wireless Systems Specialist — EV Connectivity', dates: 'Jan 2024 – Oct 2026', summary: 'Connected an EV motor testbed to the lab over MQTT for maintenance telemetry and analysis.' },
  { organization: 'ICPS Lab · Polytechnique Montréal', title: 'Graduate Researcher', dates: '2024 – Oct 2026', summary: 'Validated PLC interfaces and investigated connectivity faults across industrial lab equipment.' },
  { organization: 'Egyptian Space Agency', title: 'Electronics and Communications Engineering Intern', dates: 'Jun – Oct 2021', summary: 'Built a Raspberry Pi prototype to model onboard computing and telemetry for satellite swarms.' },
];
