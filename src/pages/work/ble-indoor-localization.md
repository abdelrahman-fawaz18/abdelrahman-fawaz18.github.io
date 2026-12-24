---
layout: ../../layouts/CaseStudyLayout.astro
slug: ble-indoor-localization
title: BLE indoor localization
summary: I used ESP32 devices and Bluetooth Low Energy to estimate the location of staff badges and tagged medical equipment in a hospital prototype.
category: Embedded systems
---

## Locating staff and equipment

A staff badge or a tag attached to a portable monitor moves from room to room. The ESP32 devices stay at known locations. The system uses the Bluetooth observations to estimate the distance between the tag and each reference.

<div class="ble-map">
<svg role="img" aria-label="Three ranges centered on ESP32 references meet at the estimated tag position in a hospital floor plan." viewBox="0 0 340 258">
<path d="M8 10H332V236H8ZM8 88H73M108 88H164V10M220 10V64M332 128H285M246 128H220V98M8 157H40M76 157H140V236M193 236V184H233M272 184H332" fill="none" stroke="#8cbcb3" stroke-opacity=".48" stroke-width="3"/>
<g stroke="#85deca" stroke-width="1.8" fill="#82e4d009" stroke-dasharray="5 5"><circle cx="105" cy="72" r="61.03"/><circle cx="235" cy="94" r="81.05"/><circle cx="109" cy="173" r="80.45"/></g>
<g fill="#95dfce" stroke="#102626" stroke-width="2"><rect x="97" y="64" width="16" height="16" rx="4"/><rect x="227" y="86" width="16" height="16" rx="4"/><rect x="101" y="165" width="16" height="16" rx="4"/></g>
<circle cx="155" cy="107" r="15" fill="#ffad7038"/><circle cx="155" cy="107" r="7" stroke="#fff5e7" stroke-width="2.5" fill="#f4a060"/>
</svg>
<div><strong>Trilateration</strong><span>ESP32 reference</span><span>Estimated tag position</span><small>Illustrative floor plan</small></div>
</div>

Each distance estimate defines a circle around one reference. Two circles can intersect at two possible locations. A third reference helps resolve which location fits all three distances. Walls, equipment, and people can affect the radio signal, so in practice the ranges may only agree approximately.
