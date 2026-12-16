# Heat sink procurement plan — Rev 0 (December 15, 2026)

**Preliminary only.** No vendor quotes, purchases, sponsorship approvals, lab inventory or fabrication release are confirmed. Source: [original ENGG 114 report](../../assets/docs/heat-sink-thermal-design-report.pdf), Tables 4, 9 and 10; [case study](../../heat-sink.html). The original report is historical and not overwritten. Candidate specifications below are planning inputs, not verified catalog availability.

## Quote scope
Ask for budgetary pricing at quantity one and two, itemized material/setup/machining/deburring/inspection costs, lead time, manufacturability feedback and achievable tolerances. Ask for student pricing or donated remnants/services without assuming approval. Shop-supplied stock is preferred until blank dimensions are approved. Do not authorize fabrication from preliminary dimensions; require approved part-only STEP/drawing. Separate any redesign quote from the original design.

## Product and test BOM (candidate / quote status)

| Item | Qty | Candidate / requirement | Status |
| --- | ---: | --- | --- |
| Heat-sink body | 1 | Monolithic 6061-T6 candidate, 50.8 × 50.8 mm footprint and 30.29 mm nominal fin-plus-base envelope | Custom RFQ; confirm CAD/stock allowance |
| Mounting plate | 1 | Separate assembly component, confirm 38 mm plate and attachment geometry | Custom RFQ |
| Fan | 1 | Delta AFB0512HHB or AFB0512HHB-F00; 12 V, 50 mm family per original report | Verify exact suffix, curve, mounting, price |
| TIM | 1 | Original McMaster 1272N29 candidate | Verify thickness, conductivity, compression, installed thermal resistance |
| M3 screws | 1 pack | Original McMaster 91292A110 candidate | Verify length, thread, engagement and pack quantity |
| M3 standoffs | 4 | Original McMaster 95947A030 candidate | Verify dimensions, thread, pack quantity |
| M3 washers | 4 | Original McMaster 93475A210 candidate | Verify dimensions/pack quantity |
| Guard and airflow duct | 1 set | Fit selected fan and fin-channel orientation | Verify installed flow; quote/borrow |
| CPU surrogate block | 1 | 50.8 mm face, machined for approved heater and sensors | Custom RFQ after lab review |
| Low-voltage heating assembly | 1 | Nominal 24 V/100 W candidate; two 24 V/50 W units are one option | Lab approval; no order |
| Heater DC supply | 1 | Compatible regulated supply with suitable current/power margin | Borrow/confirm rating first |
| Fan DC supply | 1 | Compatible regulated 12 V output | Borrow first |
| Power instrumentation | 1 set | Calibrated voltage and current measurement | Borrow first |
| Multichannel thermocouple logger | 1 | At least five synchronized measurement channels (eight-channel candidate) | Borrow first |
| Temperature sensors | 5 + safety sensor | Interface proxy, base, fin, inlet, outlet; independent safety channel/device | Confirm calibration/attachment; borrow first |
| Fixture, insulation, sensor attachments | 1 set | Vertical orientation, repeatable contact load and minimized losses | Approved design/quote |
| Protection, independent thermal shutdown, barriers, PPE | 1 set | Lab-approved electrical and thermal safety | Required before energization |
| Inspection and airflow instruments | 1 set | Dimensions, mass, flatness, airflow and pressure drop as practical | Borrow/confirm first |

## Catalog verification requests

Historical numbers from Table 9: [9146T84](https://www.mcmaster.com/9146T84/), [1272N29](https://www.mcmaster.com/1272N29/), [91292A110](https://www.mcmaster.com/91292A110/), [95947A030](https://www.mcmaster.com/95947A030/), [93475A210](https://www.mcmaster.com/93475A210/). Links identify candidates, not confirmation of fit or price. Verify stock dimensions and temper; 25 mm thick stock, if confirmed, is too thin for the nominal 30.29 mm monolithic envelope. Request current price, unit/pack quantity, availability, drawings and datasheets from supplier. No authenticated McMaster API retrieval has been performed.

## Budget and procurement gates

The original report lists $76.35 for product components and $376.92 for test equipment. These are historical estimates, exclude custom quote uncertainty and contain a heater/supply mismatch; do not treat them as current project cost. Separate product, custom machining, consumables, lab loans and optional equipment. A borrowed item costs zero only after availability is confirmed; missing items remain unpriced until quoted. Do not divert unrelated student-team sponsorship funds. No total purchase price is established.

See [drawing release checklist](TOLERANCE_STACK.md) and [verification plan](TEST_PLAN.md) before purchasing or testing.
