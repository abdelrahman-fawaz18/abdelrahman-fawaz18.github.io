---
layout: ../../layouts/CaseStudyLayout.astro
slug: nr-scheduler-validation
title: 5G NR scheduler validation
summary: I compared three downlink schedulers in a 5G NR simulator. Under heavy traffic, the choice of which device to serve next determined whether low-latency packets arrived on time.
category: Research simulation
role: Simulator implementation, verification, and experiment analysis
environment: Model-specific 5G NR downlink study
tools: Python, NumPy, typed scenarios, paired experiments, and deterministic replay
repository: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator
report: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator/blob/main/docs/experiments/scheduler-performance-study-report.md
reportLabel: Read the scheduler study
figures:
  - file: nr-topology.svg
    alt: Diagram of the three-cell FR1 scheduler-study scenario with broadband and deadline-bearing low-latency UEs.
    caption: Illustration of the three-cell FR1 study scenario and its broadband and deadline-bearing low-latency users.
    source: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator/blob/6d589b2eb83b4c96eff77488c37abbbfeffa5e86/docs/assets/scenario-topology.svg
  - file: nr-load-response.svg
    alt: Saved study plots comparing system goodput and low-latency deadline success as offered load increases for three scheduling policies.
    caption: Model-specific study results, reproduced from the repository. Interpret them with the finite-queue, allocation, and uncertainty assumptions in the linked report.
    source: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator/blob/6d589b2eb83b4c96eff77488c37abbbfeffa5e86/docs/assets/load-response.svg
evidence:
  - label: Scheduler study protocol and comparison design
    url: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator/blob/main/docs/experiments/scheduler-performance-study-protocol.md
  - label: Results, paired effects, and interpretation
    url: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator/blob/main/docs/experiments/scheduler-performance-study-report.md
  - label: Model fidelity contract
    url: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator/blob/main/docs/models/model-fidelity-contract.md
  - label: Verification and validation report
    url: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator/blob/main/docs/verification/verification-and-validation-report.md
  - label: Saved study evidence
    url: https://github.com/abdelrahman-fawaz18/5g-nr-ran-simulator/tree/main/evidence/scheduler-study-v1
---

## Packet deadlines under overload

I modeled three cells at 3.5 GHz. Broadband users competed for resources with devices sending a packet every millisecond. Each of those packets had 5 ms to arrive. I increased the broadband load in four steps and replayed the same sampled conditions for each scheduling policy.

<figure class="study-graphic deadlines">
<figcaption>Low-latency packets delivered within 5 ms</figcaption>
<small>Overload · Mean across 30 runs per scheduler</small>
<div class="bench-row"><span>Round Robin</span><b>100.0%</b><i style="--n:100%"></i></div>
<div class="bench-row"><span>Proportional Fair</span><b>96.5%</b><i style="--n:96.5%"></i></div>
<div class="bench-row"><span>Max-C/I</span><b>48.3%</b><i style="--n:48.3%"></i></div>
<div class="bench-scale"><span>0%</span><span>50%</span><span>100%</span></div>
</figure>

Round Robin gave each user a turn. Max-C/I gave a full slot to the user with the best channel. When that user’s queue ran dry, the remaining capacity in that slot went unused while other packets waited. Proportional Fair weighed the achievable rate against each user’s recent throughput.

The deadline success rate for Round Robin exceeded Max-C/I by 51.7 percentage points (paired 95% confidence interval, 42.4 to 60.5). The corresponding advantage for Proportional Fair was 48.2 points (39.8 to 57.1).

## Capacity and delivered traffic

At overload, Round Robin also delivered the highest system goodput, 190.6 Mbit/s. Max-C/I carried more payload per unit of bandwidth than Proportional Fair, 0.396 versus 0.356 bit/s/Hz. That efficiency advantage came with a much lower share of packets meeting their deadlines.

## Downlink model and verification

I implemented the simulator in Python. Path loss and interference determine signal quality, which drives link adaptation and the payload capacity of a radio allocation. A separate queue model limits delivered bytes to what each device actually has waiting.

Each scheduler returns an allocation for validation before the simulator updates its queues. I checked those updates against reference vectors, packet conservation rules, deterministic replays, and an independent analytical calculation. The comparison covers finite queues with no redistribution within a slot. The confidence intervals describe variation across the modeled runs.
