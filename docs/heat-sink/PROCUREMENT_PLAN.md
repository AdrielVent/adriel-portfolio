# Heat sink procurement plan — Rev 1 (December 16, 2026)

**Preliminary only.** A component supplier quotation was received December 16; the original stock is unsuitable and the replacement remains unpriced. No machining quote, purchase, sponsorship approval, lab inventory or fabrication release is confirmed. Source: [original ENGG 114 report](../../assets/docs/heat-sink-thermal-design-report.pdf), Tables 4, 9 and 10; [case study](../../heat-sink.html). The original report is historical and not overwritten. Candidate specifications below distinguish supplier-confirmed catalog details from pending design fit and procurement.

## Quote scope
Ask for budgetary pricing at quantity one and two, itemized material/setup/machining/deburring/inspection costs, lead time, manufacturability feedback and achievable tolerances. Ask for student pricing or donated remnants/services without assuming approval. Shop-supplied stock is preferred until blank dimensions are approved. Do not authorize fabrication from preliminary dimensions; require approved part-only STEP/drawing. Separate any redesign quote from the original design.

## Product and test BOM (candidate / quote status)

| Item | Qty | Candidate / requirement | Status |
| --- | ---: | --- | --- |
| Heat-sink body | 1 | Monolithic 6061-T6 candidate, 50.8 × 50.8 mm footprint and 30.29 mm nominal fin-plus-base envelope | Custom RFQ; confirm CAD/stock allowance |
| Mounting plate | 1 | Separate assembly component, confirm 38 mm plate and attachment geometry | Custom RFQ |
| Fan | 1 | Delta AFB0512HHB or AFB0512HHB-F00; 12 V, 50 mm family per original report | Verify exact suffix, curve, mounting, price |
| TIM | 1 | McMaster 1272N29: PS-2643, 0.020 in (0.508 mm), 3 W/(m K) | Supplier-confirmed catalog specification; installed resistance and fit pending |
| M3 screws | 1 pack | McMaster 91292A110: 5 mm length, pack of 100; formal quote M3 × 0.5 | Resolve conflicting email pitch and verify engagement |
| M3 standoffs | 4 | McMaster 95947A030: 6 mm length/hex, M3 × 0.5 female thread, each | Supplier-confirmed; verify assembly fit |
| M3 washers | 4 | McMaster 93475A210: 3.2 mm ID, 7 mm OD, 0.4–0.6 mm thick, pack of 100 | Supplier-confirmed; verify fit |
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

Historical numbers from Table 9: [9146T84](https://www.mcmaster.com/9146T84/), [1272N29](https://www.mcmaster.com/1272N29/), [91292A110](https://www.mcmaster.com/91292A110/), [95947A030](https://www.mcmaster.com/95947A030/), [93475A210](https://www.mcmaster.com/93475A210/). Supplier correspondence and a formal component quotation dated December 16 confirm 9146T84 is 25 × 50 mm 6061-T6 stock, insufficient for both the nominal 30.29 mm thickness and 50.8 mm width before finishing. The supplier recommended [9008K57](https://www.mcmaster.com/9008K57/), a 2.5 in (63.5 mm) square 6061-T6511 bar; the replacement is a candidate, not an approved material substitution or quoted item. Obtain shop approval, cut allowance and updated pricing. The screw pitch in the email differs from the formal quote; resolve before ordering. The supplied PS-2643 datasheet reports 3 W/(m K) at 20% strain and thermal impedance at 1 mm, which must not be treated as measured performance for the 0.508 mm pad. Private correspondence and prices are retained outside this repository. No authenticated McMaster API retrieval has been performed.

## Comparative thermal interface study (proposed)

Request small equal-nominal-thickness coupons (approximately 0.5 mm) in low, medium and high conductivity grades, with full 50.8 × 50.8 mm coverage, datasheets and pressure/impedance information. Examples: [3G Shielding thermal materials](https://www.3gshielding.com/catalog/Thermal), T100/T300/T600, subject to availability and suitability. No sample acquisition or sponsorship is claimed. Compare installed thickness, contact pressure, repeatability and interface temperature under matched boundary conditions; do not infer thermal resistance from conductivity alone. Start with a repeatable reference configuration before expanding. All test materials must be obtained through authorized academic procurement or explicit release.

## Budget and procurement gates

The original report lists $76.35 for product components and $376.92 for test equipment. These are historical estimates, exclude custom quote uncertainty and contain a heater/supply mismatch; do not treat them as current project cost. Separate product, custom machining, consumables, lab loans and optional equipment. A borrowed item costs zero only after availability is confirmed; missing items remain unpriced until quoted. Do not divert unrelated student-team sponsorship funds. No total purchase price is established.

See [drawing release checklist](TOLERANCE_STACK.md) and [verification plan](TEST_PLAN.md) before purchasing or testing.
