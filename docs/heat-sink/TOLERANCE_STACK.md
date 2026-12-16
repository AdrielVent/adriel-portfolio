# Heat sink drawing and tolerance-stack checklist — Rev 0, proposed

See the [original report](../../assets/docs/heat-sink-thermal-design-report.pdf), Table 4 and Fig. 8, and the [case study](../../heat-sink.html). The existing academic assembly drawing is not a released fabrication drawing.

## Nominal geometry to reconcile against part-only CAD
- Material: Al-6061 / Al-6061-T6 in the report; specify actual temper with shop and faculty.
- Footprint 50.8 × 50.8 mm; 15 fins, nominal height 29.29 mm, thickness 1.00 mm, clear gap 2.557 mm; 1.00 mm base; 7 mm access notches.
- Nominal fin-plus-base envelope: 30.29 mm before machining allowance or separate mounting hardware; channel depth/gap ≈ 11.45. Do not buy 25 mm stock for that monolithic envelope.
- The 38 mm plate in the assembly drawing is separate. Verify hole pattern and thread engagement; do not infer hole dimensions from the overall envelope.

## Release checklist
- [ ] Verify source CAD, separate heat sink from fan/fasteners/plate, export part-only STEP, reconcile dimensions and CAD mass.
- [ ] Specify drawing number/revision, units, material and temper, datums, critical dimensions, finish, burr removal, inspection method.
- [ ] Ask shop for feasible fin thickness/gap, base flatness/contact finish, notches, tool access and tolerances. Evaluate machining distortion and mounting loads.
- [ ] Identify actual mounting/contact/tool clearance dimension chains. Calculate worst-case stack as sum of absolute component tolerances only for defined linear chains; use statistical stack only with justified assumptions. Record min/max clearance against the requirement.
- [ ] Record deviations from original geometry separately. Reanalyze modified geometry before claiming comparable results.
- [ ] Obtain supervisor and shop approval, formal quotation, and inspection plan before release.

No tolerance values, released drawing, completed stack, supplier acceptance or as-built measurements are established by this checklist.
