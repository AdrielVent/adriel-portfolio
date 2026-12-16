# Heat sink verification plan — Rev 1, proposed, not executed

Date: December 16, 2026. Scope: individual academic 100 W heat sink design; no employer data. See the [case study](../../heat-sink.html), [original ENGG 114 report](../../assets/docs/heat-sink-thermal-design-report.pdf), [procurement plan](PROCUREMENT_PLAN.md) and [drawing checklist](TOLERANCE_STACK.md). The original report is retained unchanged.

## Release prerequisites — all pending

- Obtain laboratory/faculty review of the part-only drawing, material, mounting, compatible heating equipment, sensor locations, fixture, electrical protection and independent overtemperature shutdown. No energization until approved. Do not use a real CPU or an improvised household setup.
- Confirm a shop quote and approved machining drawing, then inspect the as-built 15-fin part; record material, dimensions, mass, flatness, and deviations. The 17-fin baseline is a modeled comparator unless a second physical specimen is actually made.
- Resolve the historical heater mismatch: a nominal 120 V/100 W resistive heater is 144 ohms and nominally produces only 6.25 W at 30 V. A 24 V/100 W assembly is a candidate (5.76 ohms, 4.17 A nominal), not an approved circuit. Confirm ratings and operating conditions, power margin, heater fit, mounting, insulation, wiring, control and safe shutdown with the supervisor. Borrow suitable laboratory equipment first.
- Record fan part number, orientation, voltage, installed airflow, interface material and contact pressure. Airflow/pressure-drop data alone do not measure h; estimate effective convection using a suitable correlation or measured thermal data. Document the method and uncertainty.

## Measurement and experimental comparison

- Use synchronized calibrated measurements at the CPU-surrogate/interface proxy, heat-sink base, fin, inlet and outlet; independent overtemperature monitoring is separate from logging. Record sensor attachment, calibration, response, channel assignments and locations. A single-channel logger cannot record all five temperatures simultaneously.
- Measure voltage and current at the heater under load. Electrical input P = VI is not automatically heat through the heat sink; quantify or bound parasitic fixture/ambient losses. Record fan power separately.
- Define safe test limits, stop rules, power levels, ambient tolerance, steady-state criterion and uncertainty before testing with the supervisor. The historical proposed steady-state criterion was temperature change below 0.5 °C over five minutes; confirm a criterion appropriate to the full fixture. Plan at least three repeats under comparable conditions, recording run IDs and deviations.
- Report electrical-input-based apparent thermal resistance (T_surrogate − T_inlet)/P_electrical; report heat-sink-path resistance only if heat through the sink is established. Report both with uncertainty where possible. Do not compare a fin temperature or FEA maximum directly to the CPU-interface proxy.

## Optional interface-material comparison (after reference fixture validation)

Compare documented low-, medium- and high-conductivity candidates at comparable installed thickness and controlled contact pressure. Record material ID, nominal and installed thickness, supplier test conditions, interface preparation and repeatability. Randomize or alternate trial order as practical; distinguish bulk conduction from total installed thermal resistance. Compare apparent system resistance and interface temperature difference, not intrinsic conductivity unless a suitable independent measurement method is used. Sample supply and test approval are pending.

## Proposed acceptance criteria

At the original 100 W heat load and nominal 25 °C inlet ambient, the 85 °C coursework limit corresponds to 0.600 °C/W and the self-imposed 70 °C target to 0.450 °C/W. The 69.85 °C MATLAB prediction assumes zero interface resistance and h = 65 W/(m² K); the 69.775 °C Fusion maximum is a separate quantity. No pass/fail assertion until the measured quantity, heat load and boundary conditions are comparable, with uncertainty considered. If uncertainty overlaps a limit, report the outcome as inconclusive rather than claiming a pass. If a surrogate cannot represent chip temperature, report its result as a surrogate measurement only.

## Deliverables

Approved drawing and BOM, vendor quote and as-built inspection, actual assembly photos, instrument calibration records, raw timestamped readings, measured power and loss estimates, uncertainty budget, repeatability, comparison against predictions and limits, limitations, and supervisor-reviewed report. A preliminary component quotation has been received; fabrication quotations, measurements, purchase commitments and lab approval remain pending.
