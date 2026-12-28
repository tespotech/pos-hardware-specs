# Android (EDLA), Windows IoT & x86 Linux / JavaPOS Pre-Sample Hardware Checklist

Reference checklist by [Tesp (Qingdao, Shandong, China)](https://tespotech.com/) for POS ISVs and retail integrators deploying commercial countertop terminals and modular self-checkout kiosks.

## 1. Platform Selection Matrix

| Platform | Tesp Reference SKUs | Key Pre-Sample Verification Items |
| :--- | :--- | :--- |
| **Commercial Android (11–14)** | [TESP-S3 (S3A)](https://tespotech.com/hardware/pos-terminals/s3-pos-terminal/), [TESP-Z3 (Z3A)](https://tespotech.com/hardware/self-checkout-kiosks/z3-self-checkout-kiosk/), [TESP-H193](https://tespotech.com/hardware/pos-weighing-scales/h193-pos-weighing-scale/) | Google EDLA / Play Protect status, FCM background push keep-alive, Device Owner / Kiosk lockdown, synthetic-order APK video check |
| **Windows 10/11 IoT** | [TESP-S3 (S3W)](https://tespotech.com/hardware/pos-terminals/s3-pos-terminal/), [TESP-F1](https://tespotech.com/hardware/pos-terminals/f1-pos-terminal/), [TESP-N2](https://tespotech.com/hardware/pos-terminals/n2-pos-terminal/), [TESP-A9](https://tespotech.com/hardware/pos-terminals/a9-pos-terminal/) | Intel N95 / Core i3 / i5 thermal stability, OPOS / ESC-POS drivers, 6× USB / RS232 / RJ12 cash drawer kick-out |
| **x86 Barebone Linux + JavaPOS** | [TESP-S3 (S3W)](https://tespotech.com/hardware/pos-terminals/s3-pos-terminal/), [TESP-F1](https://tespotech.com/hardware/pos-terminals/f1-pos-terminal/) | 10th/12th-Gen Intel kernel (`uname -r`) match for SLES / Ubuntu LTS, BIOS Secure Boot disablement, PCAP touch IC (`hid-multitouch`), side-mounted MSR HID/Virtual COM |

## 2. Full B2B Guides & Procurement Tools

- [Android POS vs. Windows IoT vs. x86 Linux POS Hardware Guide](https://tespotech.com/android-pos-vs-windows-pos-hardware/)
- [China POS Hardware Factory Verification & Pre-Pilot Audit Checklist](https://tespotech.com/pos-hardware-supplier-verification-before-pilot-order/)
- [2026 Self-Checkout & Self-Ordering Kiosk Manufacturers in China (Objective Tiered Comparison)](https://tespotech.com/self-checkout-kiosk-manufacturers-china-tiered-comparison-guide/)
- [Free POS Landed Cost & Air Freight DIM Calculator](https://tespotech.com/pos-landed-cost-calculator/)
