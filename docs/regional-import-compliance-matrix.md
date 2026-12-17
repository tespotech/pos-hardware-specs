# Commercial POS & Kiosk Regional Import Compliance Matrix (Non-US Focus)

Reference checklist for B2B distributors, VARs, and POS software ISVs importing open-platform Windows/Android POS terminals, kiosks, and label scales from China.

> Full guide with lab-report red flags & PCI/EMV boundary: [POS Hardware Certifications Guide](https://tespotech.com/pos-hardware-certifications-ce-fcc-rohs-pci-emvco-guide/)

| Destination Market | Mandatory Customs / Safety Marks | Wireless / Telecom Approval | Critical Importer Pitfalls |
| :--- | :--- | :--- | :--- |
| **European Union (EU)** | `CE` (EMC `EN 55032/55035`, LVD `EN 62368-1`), `RoHS 2.0`, `WEEE`, `REACH` | `CE RED (2014/53/EU)` for Wi-Fi / BT / 4G | External `12V/24V` AC/DC power brick must hold independent `EN 62368-1` compliance |
| **United Kingdom (GB)** | `UKCA` (or accepted CE during transitional recognition; UK Safety `BS EN IEC 62368-1`) | UK Radio Equipment Regulations | Always ship BS 1363 Type G fused UK power cord + signed Declaration of Conformity |
| **UAE (Dubai / Abu Dhabi)** | `ECAS` CoC via MoIAT-approved body + `UAE RoHS` (Cabinet Decision 10/217) | `TDRA` approval for Wi-Fi / BT / cellular modules | Generic CE/FCC self-declarations alone do **not** clear UAE customs for regulated electronics |
| **Saudi Arabia (KSA)** | `SASO` / `SABER` PCoC + SCoC + `Saudi RoHS` | `CST` (formerly CITC) for RF modules | BS 1363 Type G plug (230V/60Hz) and Arabic/English rating plate details |
| **Brazil (LATAM)** | `INMETRO` (where applicable on external PSU/scales) + fiscal integration readiness | `ANATEL` homologation for Wi-Fi / BT / 4G | Clarify local `ANATEL` scope before shipping wireless SKUs; `NBR 14136` plug |
| **Mexico (LATAM)** | `NOM-019-SCFI` / `NOM-001` electrical safety | `IFETEL` for wireless modules | Importer of record must match NOM certificate holder or authorized letter |
| **Russia & EAEU** | `EAC` (TR CU `004/2011` Safety + `020/2011` EMC + `037/2016` RoHS) | `FAC` / `FSS` notification if crypto/RF enabled | Check Europlug Type C/F power cord and Cyrillic rating details |

**Payment Security Boundary**: Keep `PCI PTS 6.x` and `EMVCo L1/L2/L3` certification strictly inside the local acquirer external PIN-pad mounted to the open POS/kiosk host.
