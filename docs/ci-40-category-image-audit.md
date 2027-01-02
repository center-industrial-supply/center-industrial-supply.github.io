# CI-40 category image audit

Audit of category card images on current `main` (`247f9b6`) using `.cursor/skills/verify-category-image-fit`.

Verdicts: **fit**, **borderline**, **mismatch**.

Replacement cap for this run: at most 10 clear mismatches. Remaining issues stay on the borderline list.

## Summary

| Verdict | Count |
|---------|------:|
| fit | 8 |
| borderline | 6 |
| mismatch | 29 |
| **Total** | **43** |

## Top-level categories (12)

| Category | Current image | Verdict | Reason |
|----------|---------------|---------|--------|
| Standard Equipment | `/images/categories/standard-equipment.jpg` | mismatch → replaced | Was a used-tool flea market of mixed welders and scrap. Now the GYS EASYMIG 180 catalog photo (`public/images/products/easymig-180-4-xl/GYS-EASYMIG-180-4-XL.png`), a MIG/MAG/MMA power source. |
| Welding Consumables | `/images/categories/welding-consumables.jpg` | fit | Close-up of coiled welding wire, which matches filler-metal consumables. |
| Engine Driven Welders | `/images/categories/engine-driven-welder.jpg` | mismatch → replaced | Was an Atlas Copco portable air compressor. Now the MOSA Magic Weld 200 catalog photo (`public/images/products/magic-weld-200-2/MOSA-MAGIC-WELD-200.png`). |
| Standard Welding Automation | `/images/categories/standard-welding-automation.jpg` | mismatch → replaced | Was an automotive body-shop robot line. Now the ESAB Versotrac EWT 1000 welding tractor catalog photo (`public/images/products/versotrac-etw-1000-welding-tractor/ESAB-Versotrac-EWT-1000-Welding-Tractor.jpg`). |
| Robot Systems | `/images/categories/robot-systems.jpg` | fit | Industrial robot arm with a welding torch over a metal fixture. |
| CNC Cutting & Drilling Automation | `/images/categories/cutting-drilling-automation.jpg` | fit | CNC cutting head working a plate on a machine table. |
| Tube and Pipe Cutting & Welding Solutions | `/images/categories/tube-and-pipe-cutting-and-welding-solutions.jpg` | borderline | Bundle of stainless tubes is related, but the card does not show cutting, bevelling, or orbital welding equipment. |
| Induction Heating Machine | `/images/categories/induction-heating-machine.jpg` | mismatch → replaced | Was a foundry ladle pouring molten metal. Now the GYS Powerduction 37LG catalog photo (`public/images/products/powerduction-37lg/GYS-Powerduction-37LG.png`). |
| PPE & Welding Accessories | `/images/categories/ppe-and-accessories.jpg` | fit | Welder in helmet, jacket, and gloves in a fabrication shop. |
| Laser Welding | `/images/categories/laser-welding.jpg` | mismatch → replaced | Was the same CNC laser cutting machine used on the cutting category. Now the Hgstar SMART 3-in-1 laser welding machine catalog photo (`public/images/products/hgstar-smart-3-in-1-laser-welding-machine/Hgstar-HGSTAR-SMART-3-in-1-Laser-Welding-Machine.jpg`). |
| Welding & Cutting Torch | `/images/categories/welding-and-cutting-torch.jpg` | borderline | Mechanized cutting torch in action is torch-related, but the catalog items are handheld MIG torches. |
| Stud Welding Equipment | `/images/categories/stud-welding-equipment.jpg` | mismatch → replaced | Was a generic handheld arc weld with no stud gun or studs. Now the IKING ST-2500 drawn-arc stud welder catalog photo (`public/images/products/shear-stud-welder-st2500/IKING-IKING-ST-Series-Shear-Stud-Welding-Machine.jpg`), cut out onto the card gray. |

## Standard Equipment subcategories (6)

| Category | Current image | Verdict | Reason |
|----------|---------------|---------|--------|
| Gas Welding and Cutting Apparatus | `/images/categories/subcategories/gas-welding-and-cutting-apparatus.jpg` | mismatch → replaced | Was a CNC plasma or laser torch cutting plate. Now the Wilson KHTB-23E gas welding and cutting kit catalog photo (`public/images/products/gas-welding-cutting-kit-khtb-23e/Wilson-Gas-Welding-Cutting-Kit-KHTB-23E.jpg`). |
| MIG/MAG Welding Equipment | `/images/categories/subcategories/mig-mag-welding-equipment.jpg` | mismatch → replaced | Was a stick electrode holder and rod. Now the Aotai MIG350i catalog photo (`public/images/products/aotai-mig350i/Aotai-Aotai-MIG350i.png`). |
| MMA Welding Equipment | `/images/categories/subcategories/mma-welding-equipment.jpg` | mismatch → replaced | Was a TIG torch and filler rod. Now the ESAB Rogue ES 200i Pro catalog photo (`public/images/products/rogue-150i-180i-200i/ESAB-Rogue-150i-180i-200i.jpg`). |
| Multi-Process Welding Equipment | `/images/categories/subcategories/multi-process-welding.jpg` | mismatch | CNC plasma cutting a beam, not a multi-process welder. |
| Plasma Arc Cutting Equipment | `/images/categories/subcategories/plasma-arc-cutting-equipment.jpg` | borderline | CNC plasma table is plasma cutting, but this subcategory is the portable plasma cutters; CNC plasma belongs under Cutting & Drilling. |
| TIG Welding Equipment | `/images/categories/subcategories/tig-welding-equipment.jpg` | fit | Welder in a helmet running a TIG-style torch with a bright arc. |

## Welding Automation subcategories (5)

| Category | Current image | Verdict | Reason |
|----------|---------------|---------|--------|
| Submerged Arc Welding Equipment | `/images/categories/subcategories/submerged-arc-welding-equipment.jpg` | mismatch | Open-arc handheld weld on square tube; submerged arc keeps the arc under flux. |
| Column & Boom | `/images/categories/subcategories/column-and-booms.jpg` | mismatch | Factory hall with an overhead crane, not a welding column and boom. |
| Gantries | `/images/categories/subcategories/gantries.jpg` | mismatch | Process piping, valves, and pumps, not a welding gantry. |
| Tank Welders | `/images/categories/subcategories/tank-welders.jpg` | mismatch | Manual welder on a steel structure outdoors, not a tank-welding tractor or carriage. |
| MIG/FCAW Welding Carriages | `/images/categories/subcategories/mig-fcaw-welding-carriages.jpg` | mismatch | Handheld MIG weld; no travel carriage or tractor is visible. |

## Robot Systems subcategories (3)

| Category | Current image | Verdict | Reason |
|----------|---------------|---------|--------|
| Welding Robots | `/images/categories/subcategories/welding-robots.jpg` | borderline | Industrial robot cell is related, but the arm has a gripper, not a welding torch. |
| Robots for Spot Welding & Material Handling | `/images/categories/subcategories/robots-for-spot-welding-material-handling.jpg` | mismatch | CNC plate cutting machine in a shop, not a spot-welding or material-handling robot. |
| Positioners | `/images/categories/subcategories/positioners.jpg` | mismatch | Stainless process piping, not a welding positioner. |

## CNC Cutting & Drilling subcategories (4)

| Category | Current image | Verdict | Reason |
|----------|---------------|---------|--------|
| CNC Laser Cutting Machines | `/images/categories/subcategories/cnc-laser-cutting-machines.jpg` | fit | CNC laser cutting head working plate on a slat table. |
| CNC Plasma Cutting Machines | `/images/categories/subcategories/cnc-cutting-machines.jpg` | mismatch | Bodor laser cutting head on plate, not a plasma torch. |
| CNC Plate Drilling Machines | `/images/categories/subcategories/cnc-plate-drilling-machines.jpg` | borderline | Manual drill press on a small plate; not a CNC plate drilling machine. |
| CNC Beam Drilling & Cutting Machines | `/images/categories/subcategories/cnc-beam-drilling-cutting-machines.jpg` | mismatch | Finished steel truss against the sky, not a beam drilling or cutting machine. |

## PPE subcategories (5)

| Category | Current image | Verdict | Reason |
|----------|---------------|---------|--------|
| Air Filter Mask | `/images/categories/subcategories/airfiltermask.jpg` | fit | Worker wearing a half-face respirator with filter cartridges. |
| Fire Blanket | `/images/categories/subcategories/fire-blankets.jpg` | mismatch → replaced | Was a gold emergency mylar space blanket. Now the New Fire E-glass fire blanket catalog photo (`public/images/products/new-fire-fire-blanket/newfire-Fire-Blanket.png`). |
| Safety Spectacles | `/images/categories/subcategories/safety-spectacles.jpg` | borderline | Safety glasses are in the background; the machine is the main subject. |
| Welding Gloves | `/images/categories/subcategories/welding-gloves.jpg` | mismatch | Dark welding scene; gloves are not identifiable as the subject. |
| Welding Helmet | `/images/categories/subcategories/welding-helmet-ppe-and-accessories.jpg` | fit | Welder lifting a welding helmet, with the helmet as the clear subject. |

## Tube and Pipe subcategories (8)

| Category | Current image | Verdict | Reason |
|----------|---------------|---------|--------|
| Exact Pipe Cutting Machines | `/images/categories/subcategories/exact-pipe-cutting-machines.jpg` | mismatch | Handheld angle grinder on plate, not an Exact pipe saw. |
| Orbital Cutting Machines | `/images/categories/subcategories/orbital-cutting-machines.jpg` | mismatch | CNC plate cutting, not an orbital pipe cutter. |
| Orbital Bevelling Machines | `/images/categories/subcategories/orbital-bevelling-machines.jpg` | mismatch | CNC plate cutting, not an orbital pipe beveler. |
| Orbital Welding Machines | `/images/categories/subcategories/orbital-welding-machines.jpg` | mismatch | Manual TIG weld on a bracket, not an orbital pipe welder. |
| I.D. Mount Pipe Bevelers | `/images/categories/subcategories/i-d-mount-pipe-bevelers.jpg` | mismatch | CNC laser or plasma plate cutting, not an ID-mount pipe beveler. |
| O.D. Mount Pipe Beveling Machines | `/images/categories/subcategories/o-d-mount-pipe-beveling-machines.jpg` | mismatch | Handheld angle grinder, not an OD-mount pipe beveler. |
| Pipe Cold Cutting Range 2-48 | `/images/categories/subcategories/pipe-cold-cutting-range-2-48.jpg` | mismatch | Angle grinder throwing sparks on a large pipe; cold cutting is a spark-free machine cut. |
| Clamshell Pipe Cold Cutter Type DLW-HD 48-57 | `/images/categories/subcategories/clamshell-pipe-cold-cutter-type-dlw-hd-48-57.jpg` | mismatch | Workshop grinding at a bench, not a clamshell pipe cutter. |

## Planned replacements this run (max 10)

Homepage mismatches first, then the swapped Standard Equipment cards:

1. `engine-driven-welder`
2. `standard-equipment`
3. `standard-welding-automation`
4. `laser-welding`
5. `stud-welding-equipment`
6. `induction-heating-machine`
7. `gas-welding-and-cutting-apparatus`
8. `mig-mag-welding-equipment`
9. `mma-welding-equipment`
10. `fire-blankets`

## Replacements completed this run

| # | Category | Source catalog photo |
|---|----------|----------------------|
| 1 | Engine Driven Welders | `public/images/products/magic-weld-200-2/MOSA-MAGIC-WELD-200.png` |
| 2 | Standard Equipment | `public/images/products/easymig-180-4-xl/GYS-EASYMIG-180-4-XL.png` |
| 3 | Standard Welding Automation | `public/images/products/versotrac-etw-1000-welding-tractor/ESAB-Versotrac-EWT-1000-Welding-Tractor.jpg` |
| 4 | Laser Welding | `public/images/products/hgstar-smart-3-in-1-laser-welding-machine/Hgstar-HGSTAR-SMART-3-in-1-Laser-Welding-Machine.jpg` |
| 5 | Stud Welding Equipment | `public/images/products/shear-stud-welder-st2500/IKING-IKING-ST-Series-Shear-Stud-Welding-Machine.jpg` |
| 6 | Induction Heating Machine | `public/images/products/powerduction-37lg/GYS-Powerduction-37LG.png` |
| 7 | Gas Welding and Cutting Apparatus | `public/images/products/gas-welding-cutting-kit-khtb-23e/Wilson-Gas-Welding-Cutting-Kit-KHTB-23E.jpg` |
| 8 | MIG/MAG Welding Equipment | `public/images/products/aotai-mig350i/Aotai-Aotai-MIG350i.png` |
| 9 | MMA Welding Equipment | `public/images/products/rogue-150i-180i-200i/ESAB-Rogue-150i-180i-200i.jpg` |
| 10 | Fire Blanket | `public/images/products/new-fire-fire-blanket/newfire-Fire-Blanket.png` |

This run replaced 10 clear mismatches. The other 19 mismatches and 6 borderline cases stay listed for a later pass and are tracked in CI-61.
