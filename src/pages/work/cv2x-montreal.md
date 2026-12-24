---
layout: ../../layouts/CaseStudyLayout.astro
slug: cv2x-montreal
title: C-V2X across Montreal road layouts
summary: I compared direct vehicle-to-vehicle communication on two Montréal road layouts. I kept the radio settings fixed and varied the vehicle count and the model of signal fading.
category: Communication systems · Simulation study
role: Experiment design, simulation configuration, and Python analysis
environment: Two Montreal road layouts · fixed sidelink configuration
tools: OMNeT++, Veins, SUMO, OpenCV2X, OpenStreetMap, and Python
repository: https://github.com/abdelrahman-fawaz18/cv2x-mode4-montreal
report: https://github.com/abdelrahman-fawaz18/cv2x-mode4-montreal/blob/main/docs/methodology/README.md
reportLabel: Read the methodology
evidence:
  - label: View the two SUMO road networks (© OpenStreetMap contributors)
    url: /images/evidence/cv2x-road-layouts.webp
  - label: OpenStreetMap data attribution and license
    url: https://www.openstreetmap.org/copyright
  - label: Experiment configuration
    url: https://github.com/abdelrahman-fawaz18/cv2x-mode4-montreal/blob/main/simulation/omnet-project/omnetpp.ini
  - label: Python metric-analysis workflow
    url: https://github.com/abdelrahman-fawaz18/cv2x-mode4-montreal/tree/main/analysis
  - label: Results and study boundaries
    url: https://github.com/abdelrahman-fawaz18/cv2x-mode4-montreal#results
---

## Packet reception on two road layouts

At 25 vehicles, the downtown grid received about 85% of packets and the lower-density corridor about 69%. Switching fading models changed the reception rate by less than 0.3 percentage points on either route.

<figure class="study-graphic reception">
<figcaption>Packets received at 25 vehicles</figcaption>
<small>Share of expected packet receptions · One run per configuration</small>
<table><thead><tr><th scope="col">Road layout</th><th scope="col">Jakes</th><th scope="col">Nakagami</th></tr></thead><tbody>
<tr><th scope="row">City center</th><td>84.98%</td><td>85.20%</td></tr>
<tr><th scope="row">Lower density</th><td>68.59%</td><td>68.87%</td></tr>
</tbody></table>
</figure>

Reception rose from five through 25 vehicles and dipped at 30 in all four comparisons. Channel occupancy increased at the highest load. With one run per configuration, the peak describes these particular trips.

## Vehicle movement and sidelink simulation

I converted OpenStreetMap roads into SUMO scenarios and linked vehicle positions to OMNeT++ through Veins. OpenCV2X modeled C-V2X Mode 4 communication between the vehicles. I used Python to compare aggregate packet reception, channel occupancy, and the spread in reception rates across individual receivers.
