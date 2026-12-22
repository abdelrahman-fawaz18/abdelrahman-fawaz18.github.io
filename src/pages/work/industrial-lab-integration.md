---
layout: ../../layouts/CaseStudyLayout.astro
slug: industrial-lab-integration
title: ICPS lab integration & EV testbed telemetry
summary: Validating device interfaces in the ICPS Lab and connecting an EV motor testbed to the lab for telemetry and analysis.
category: Industrial integration
role: Graduate Researcher at the ICPS Lab and Wireless Systems Specialist
environment: ICPS Lab at Polytechnique Montréal and an industrial EV motor testbed
tools: Siemens PLC, TIA Portal, MQTT, industrial networks, and sensors
figures:
  - file: ev-telemetry-overview.svg
    alt: An EV motor testbed sends maintenance readings to the ICPS Lab over MQTT.
    caption: The MQTT link carries motor and sensor readings from the testbed to the ICPS Lab.
    dark: true
---

## Connecting an industrial laboratory

At the ICPS Lab, I supported integration across PLC control, robots, RFID, cameras, and optical and proximity sensors. The work involved the interfaces linking control, sensing, and communications within the laboratory.

## Lab interface validation

I supported interface validation, investigated connectivity problems, and produced architecture and connection documentation. Siemens TIA Portal was part of the control and PLC workflow.

Troubleshooting required tracing a connection across device interfaces, configuration, and the wider communication path. The documentation helped make those relationships understandable and gave the team a reference for investigating faults.

## EV testbed telemetry

I designed and implemented the MQTT link between the EV motor testbed and the ICPS Lab. It carried readings such as current, voltage, torque, motor speed, vibration, and temperature for maintenance experiments and analysis. I worked with R&D, IT, maintenance engineers, and technicians on the testbed’s connectivity and experiment requirements.
