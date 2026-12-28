# Tesp Commercial POS & Self-Checkout Hardware Integration Reference

Open engineering documentation and helper utilities for **POS software ISVs, system integrators, and retail/hospitality hardware distributors** deploying commercial POS terminals, self-checkout kiosks, and barcode label printing scales.

Maintained by **[Tesp (Tespotech)](https://tespotech.com/)** — a direct B2B commercial POS hardware manufacturer headquartered in **Qingdao, Shandong, China**.

---

## Quick Links

- **Official Website (6 Languages)**: [English](https://tespotech.com/) · [Deutsch](https://tespotech.com/de/) · [Português (BR)](https://tespotech.com/pt/) · [Español](https://tespotech.com/es/) · [Русский](https://tespotech.com/ru/) · [العربية](https://tespotech.com/ar/)
- **Interactive Tool**: [Free POS Hardware Landed Cost & Air Freight DIM Calculator](https://tespotech.com/pos-landed-cost-calculator/)
- **Hardware Catalog**: [Touch POS Terminals](https://tespotech.com/hardware/pos-terminals/) · [Self-Checkout Kiosks (Z3)](https://tespotech.com/hardware/self-checkout-kiosks/z3-self-checkout-kiosk/) · [Barcode Label Scales (H193)](https://tespotech.com/hardware/pos-weighing-scales/h193-pos-weighing-scale/)
- **OEM & Private-Label**: [OEM Hardware Customization](https://tespotech.com/services/oem-private-label/) (1-unit sample MOQ, 1-year warranty + 14-day DOA free spare-part dispatch)

---

## Included Engineering References & Tools

| Resource | What It Covers |
| :--- | :--- |
| [ESC/POS 58mm & 80mm Printer Reference](esc-pos-58mm-80mm-reference.md) | Hex commands for initialization, paper cut, RJ12 cash-drawer kick, character code pages, and native QR printing |
| [RJ12 6P6C Cash Drawer Pinout Guide](rj12-cash-drawer-pinout.md) | Epson vs. Star 12V/24V solenoid wiring, pulse width limits, and pre-deployment voltage verification |
| [Z3 Self-Checkout Kiosk Mounting & I/O Checklist](z3-kiosk-mounting-and-io-checklist.md) | Floor-standing, countertop, and wall-mount sizing, 2D scanner geometry, EMV bracket clearance, and power isolation |
| [Regional Import Compliance Matrix](regional-import-compliance-matrix.md) | Customs & regulatory checklist for EU (CE/RED/RoHS/WEEE), UK (UKCA), UAE (ECAS/TDRA), Saudi Arabia (SASO), Brazil, Mexico, and EAEU |
| [H193 EAN-13 Weight/Price Barcode Utility](https://github.com/tespotech/pos-hardware-specs/blob/main/tools/h193-ean13-weight-barcode.mjs) | Zero-dependency Node.js CLI to generate & validate grocery scale EAN-13 barcodes (prefixes `20–29`, PLU + weight/price + check digit) |

---

## Active Commercial Hardware Matrix (Reference Builds · Customizable per Project)

All Windows models support **Windows 10 / 11 IoT** (Intel Celeron / N95 / N97 / Core i3 / i5, 8–16 GB RAM, 128–512 GB SSD). Android models support **Android 11–14** (RK3568 / RK3576).

| Model | Category | Display | Built-in Peripherals | Carton & Air Freight Notes | Product Page |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TESP-A9** | Foldable Fanless POS | 15.6" FHD (+ opt. 15.6" CFD) | External / modular | `42×34×26 cm` (`4.8 kg` / `7.4 kg` DIM — cuts air freight 35%–40%) | [A9 Specs](https://tespotech.com/hardware/pos-terminals/a9-pos-terminal/) |
| **TESP-S3** | Dual-Platform Metal POS | 15" / 15.6" FHD (+ opt. CFD) | Windows (`S3W`) or Android (`S3A`) | `44×36×26 cm` (`5.4 kg`), foldable aluminum chassis | [S3 Specs](https://tespotech.com/hardware/pos-terminals/s3-pos-terminal/) |
| **TESP-F1** | All-in-One POS | Dual 15.6" FHD | **58 mm std / 80 mm opt** printer + 2D scanner | `40×32×26 cm` (`4.4 kg`) | [F1 Specs](https://tespotech.com/hardware/pos-terminals/f1-pos-terminal/) |
| **TESP-N2** | Printer-Integrated POS | 15.6" FHD (+ opt. 15.6" CFD) | **58 mm std / 80 mm opt** thermal printer | `42×35×28 cm` (`5.1 kg`) | [N2 Specs](https://tespotech.com/hardware/pos-terminals/n2-pos-terminal/) |
| **TESP-A2** | Classic Desktop POS | 15.6" FHD (+ opt. 11.6" CFD) | Full I/O rear bay | `46×42×32 cm` (`5.8 kg`) | [A2 Specs](https://tespotech.com/hardware/pos-terminals/a2-pos-terminal/) |
| **TESP-N1** | Dual-Screen Desktop POS | 15.6" FHD (+ opt. 15.6" CFD) | Full I/O rear bay | `45×40×30 cm` (`5.5 kg`) | [N1 Specs](https://tespotech.com/hardware/pos-terminals/n1-pos-terminal/) |
| **TESP-Z3** | Modular Self-Checkout Kiosk | 21.5" / 27" FHD Touch | **58 mm std / 80 mm opt** printer, 2D scanner, EMV bracket | `76×52×48 cm` (`26.0 kg`), floor / countertop / wall | [Z3 Specs](https://tespotech.com/hardware/self-checkout-kiosks/z3-self-checkout-kiosk/) |
| **TESP-H193** | POS Weighing & Label Scale | Dual-Screen Retail Scale | `15 kg / 5 g`, 58 mm receipt or barcode label printer | `48×44×27 cm` (`8.6 kg`), Ethernet / USB / RS232 | [H193 Specs](https://tespotech.com/hardware/pos-weighing-scales/h193-pos-weighing-scale/) |

---

## Quick Test: EAN-13 Scale Barcode Validator

```bash
node tools/h193-ean13-weight-barcode.mjs --prefix 21 --plu 04582 --value 01345
```

---

## Field Engineering & Procurement Guides

- [Built-In Thermal Printer POS (58mm vs 80mm) & RJ12 Cash Drawer Integration Guide (F1 / N2 / S3)](https://tespotech.com/pos-terminal-built-in-thermal-printer-58mm-80mm-rj12-cash-drawer-guide/)
- [2026 POS Terminal Cost Breakdown: Factory FOB, Air DIM vs. Sea Freight & 3-Year TCO](https://tespotech.com/pos-system-hardware-cost-breakdown-b2b-guide/)
- [POS Terminal Quote RFQ Specification Sheet (24h FOB Benchmark)](https://tespotech.com/pos-hardware-configuration-sheet-what-to-send-for-a-quote/)
- [Self-Checkout Barcode Scanner Comparison: Embedded 2D Kiosk vs. Handheld](https://tespotech.com/self-checkout-barcode-scanner-comparison/)
- [2026 Self-Checkout Kiosk Manufacturers in China (Objective Tiered Comparison)](https://tespotech.com/self-checkout-kiosk-manufacturers-china-tiered-comparison-guide/)
- [Android vs. Windows IoT vs. x86 Linux/JavaPOS POS Hardware Guide](https://tespotech.com/android-pos-vs-windows-pos-hardware/)
- [China POS Hardware Factory Verification & Pre-Pilot Audit Checklist](https://tespotech.com/pos-hardware-supplier-verification-before-pilot-order/)
- [OS, Linux/JavaPOS & Android EDLA Checklist](os-linux-javapos-android-edla-checklist.md)

---

## Compliance & B2B Engineering Contact

- **Compliance Documentation**: CE-EMC (`2014/30/EU`), FCC Class B SDoC (`47 CFR Part 15`), RoHS (`2015/863/EU`), UKCA Safety (`BS EN IEC 62368-1`)
- **Headquarters**: Qingdao, Shandong, China
- **B2B Engineering Desk**: [Request 24h FOB Quote](https://tespotech.com/contact-us/)
