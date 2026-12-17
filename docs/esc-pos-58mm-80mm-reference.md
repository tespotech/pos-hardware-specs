# ESC/POS Thermal Receipt Printer Command Reference (58 mm Standard / 80 mm Optional)

Applicable to built-in thermal receipt printers on **Tesp F1, N2, Z3** (58 mm standard, 80 mm optional) and external USB/LAN/Serial ESC/POS printers.

## 1. Paper Width & Printable Columns

| Paper Roll Width | Printable Width | Dots per Line (203 DPI) | Font A (12×24) Chars | Font B (9×17) Chars |
| :--- | :--- | :--- | :--- | :--- |
| **58 mm** (standard built-in) | 48 mm | 384 dots | 32 chars | 42 chars |
| **80 mm** (optional built-in / external) | 72 mm | 576 dots | 48 chars | 64 chars |

> Detailed selection criteria: [58mm vs 80mm POS Receipt Printer Checklist](https://tespotech.com/58mm-vs-80mm-pos-receipt-printer-checklist/)

## 2. Core Hex Commands

| Action | Hex Sequence | Notes |
| :--- | :--- | :--- |
| Initialize printer | `1B 40` | Always send at start of every receipt job |
| Align Left / Center / Right | `1B 61 00` / `01` / `02` | Reset to `00` before item tables |
| Bold ON / OFF | `1B 45 01` / `1B 45 00` | Use for totals and order numbers |
| Feed & Partial Cut (80 mm auto-cutter) | `1D 56 42 00` | Safe across most 80 mm cutters |
| Cash Drawer Kick (Pin 2, 100 ms ON / 100 ms OFF) | `1B 70 00 32 32` | Verify 12V vs 24V solenoid first |
| Select Code Page (PC858 Euro / WPC1252 / PC866 Cyrillic / WPC1256 Arabic) | `1B 74 <n>` | Confirm table index in printer self-test sheet |

## 3. Pre-Rollout ISV Verification Checklist

1. Print hardware self-test page on power-up to confirm baud rate (typically `9600` or `115200 bps` on Serial) and code page index.
2. For non-Latin receipts (Cyrillic, Arabic, Turkish, accented ES/DE/PT), verify either native code-page mapping or raster bitmap rendering (`GS v 0`).
3. Keep thermal roll diameter within the chassis pocket limit (e.g., `50–60 mm` on compact built-in 58 mm bays; `80 mm` max on external countertop printers).
