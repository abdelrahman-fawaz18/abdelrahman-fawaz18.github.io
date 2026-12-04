---
layout: ../../layouts/CaseStudyLayout.astro
slug: ev-connectivity-qos
title: 5G QoS-aware network slicing for connected vehicles
summary: My master’s thesis at Polytechnique Montréal mapped remote EV maintenance needs to communication requirements and evaluated 5G uplink prioritization in simulation.
category: Master’s thesis
role: M.A.Sc. researcher, Polytechnique Montréal
environment: Controlled single-cell 5G NR uplink simulation
tools: ns-3, 5G-LENA, C++, and Python
repository: https://github.com/abdelrahman-fawaz18/ev-maintenance-5g-qos
report: https://doi.org/10.1108/JQME-06-2026-0131
reportLabel: Read the published article
finding: Under simulated congestion, dedicated QoS flows and QoS-aware scheduling helped maintenance alerts and fault reports arrive reliably and with lower delay.
contribution: I mapped maintenance workflows to communication requirements, implemented a controlled 5G NR uplink experiment, and analyzed delivery, latency, and deadline performance.
leadFigure:
  file: ev-traffic-classes.svg
  alt: Three simulated maintenance traffic classes mapped to different quality-of-service treatment and assessed under background load.
  caption: The simulation tests how different network treatment affects routine diagnostics, maintenance alerts, and fault reports.
  source: https://github.com/abdelrahman-fawaz18/ev-maintenance-5g-qos#system-design
evidence:
  - label: Simulation methodology and traffic models
    url: https://github.com/abdelrahman-fawaz18/ev-maintenance-5g-qos/blob/main/docs/methodology.md
  - label: Results and interpretation
    url: https://github.com/abdelrahman-fawaz18/ev-maintenance-5g-qos/blob/main/docs/results.md
---

## From maintenance workflows to communication requirements

For my M.A.Sc. thesis in Industrial Engineering at Polytechnique Montréal, I organized remote electric vehicle maintenance workflows into use cases. I mapped what each one needed from the network, including how quickly messages had to arrive and how much loss the workflow could tolerate. I also compared those needs with the coverage of existing standards.

## Testing 5G uplink prioritization

I modeled routine diagnostics, urgent maintenance alerts, and critical fault reports as three UDP traffic classes. I wrote C++ traffic generators in ns-3 and used 5G-LENA to compare a default proportional-fair scheduler with dedicated QoS flows and QoS-aware scheduling for alerts and faults. The topology, radio conditions, and traffic inputs were held constant across the policy comparison.

I used Python to analyze packet delivery, latency, and deadline violations across paired runs. Examining delivery and latency together accounted for packets that never arrived.

## Results and scope

Giving alerts and fault reports priority helped preserve their delivery and keep delays low as background load rose. Routine diagnostics remained best effort and degraded under congestion. The result describes how scheduling redistributed capacity within a modeled single-cell uplink with one stationary EV and a non-bottleneck core.

Soumaya Yacout and I published the uplink study in the *Journal of Quality in Maintenance Engineering*.
