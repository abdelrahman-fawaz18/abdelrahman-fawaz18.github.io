---
layout: ../../layouts/CaseStudyLayout.astro
slug: production-line-simulation
title: Electronics production-line simulation
summary: A discrete-event simulation exploring how buffers, pallets, and batch sizes affect an electronics production line.
category: Systems simulation
role: Co-development and verification of the production model
environment: Eight-station electronics production-line model
tools: AnyLogic, OptQuest, Excel, and discrete-event simulation
---

## Where work accumulated

Three part streams came together on an eight-station electronics line. I helped build and verify an AnyLogic model to study how the number of pallets, batch sizes, and release rules affected throughput.

In the second configuration, stations 1 and 4 had the highest buffer utilization. They also had the two longest mean processing times among the seven stations listed in the processing-time table.

<figure class="study-graphic station-plot">
<figcaption>Mean processing time by station</figcaption>
<small>Seconds per operation · The two busiest buffers are highlighted</small>
<div class="station-row hot"><span>S1</span><i style="--n:90.38%"></i><b>40.67 s</b></div>
<div class="station-row "><span>S2</span><i style="--n:83.71%"></i><b>37.67 s</b></div>
<div class="station-row "><span>S3</span><i style="--n:65.93%"></i><b>29.67 s</b></div>
<div class="station-row hot"><span>S4</span><i style="--n:93.33%"></i><b>42.00 s</b></div>
<div class="station-row "><span>S5</span><i style="--n:80.73%"></i><b>36.33 s</b></div>
<div class="station-row "><span>S6</span><i style="--n:78.51%"></i><b>35.33 s</b></div>
<div class="station-row "><span>S7</span><i style="--n:74.82%"></i><b>33.67 s</b></div>
</figure>

## Pallet allocation and batch sizes

The model included setup times, variability at manual workstations, and random jams. When a station took longer to finish a part, incoming work could accumulate in its buffer and tie up pallets needed elsewhere.

We used OptQuest and Excel to compare configurations under the same operating assumptions. The selected buffer and release strategy increased simulated throughput and reduced the cost of lost production in the model.
